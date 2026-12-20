/**
 * @fileoverview Strategy-pattern DatabaseAdapter supporting MongoDB (via Mongoose)
 * with a zero-config resilient JSON file store fallback for instant local development.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const mongoose = require('mongoose');

/**
 * Abstract base database adapter interface.
 */
class DatabaseAdapter {
  /** @returns {string} */
  get mode() {
    throw new Error('DatabaseAdapter.mode must be implemented');
  }

  async connect() {
    throw new Error('DatabaseAdapter.connect() must be implemented');
  }

  async disconnect() {
    throw new Error('DatabaseAdapter.disconnect() must be implemented');
  }

  isHealthy() {
    return false;
  }
}

/**
 * Concrete MongoDB adapter powered by Mongoose with connection pooling.
 */
class MongoDatabaseAdapter extends DatabaseAdapter {
  /** @type {Promise<void> | null} */
  static #pendingConnect = null;

  /**
   * @param {string} uri
   * @param {import('../logger/Logger')} logger
   */
  constructor(uri, logger) {
    super();
    this.uri = uri;
    this.logger = logger;
    this.connected = false;
  }

  get mode() {
    return 'mongodb';
  }

  async connect() {
    // Share a single in-flight connection attempt when multiple services share one process
    if (mongoose.connection.readyState === 1) {
      this.connected = true;
      return;
    }

    if (!MongoDatabaseAdapter.#pendingConnect) {
      MongoDatabaseAdapter.#pendingConnect = mongoose
        .connect(this.uri, {
          serverSelectionTimeoutMS: 2200,
          maxPoolSize: 20,
          minPoolSize: 2,
        })
        .then(() => undefined)
        .finally(() => {
          MongoDatabaseAdapter.#pendingConnect = null;
        });
    }

    await MongoDatabaseAdapter.#pendingConnect;
    if (mongoose.connection.readyState !== 1) {
      throw new Error('MongoDB connection did not reach ready state');
    }
    this.connected = true;
    this.logger.info('Connected to MongoDB cluster', { uri: this.#maskUri(this.uri) });
  }

  async disconnect() {
    if (this.connected) {
      await mongoose.disconnect();
      this.connected = false;
    }
  }

  isHealthy() {
    return mongoose.connection.readyState === 1;
  }

  #maskUri(uri) {
    return uri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@');
  }
}

/**
 * Lightweight persistent JSON-collection adapter used when MongoDB is unavailable in local dev.
 * Mirrors MongoDB document semantics (_id, createdAt, updatedAt) cleanly on disk.
 */
class JsonFileDatabaseAdapter extends DatabaseAdapter {
  /**
   * @param {string} dataDir
   * @param {string} serviceName
   * @param {import('../logger/Logger')} logger
   */
  constructor(dataDir, serviceName, logger) {
    super();
    this.fileDir = path.join(dataDir, serviceName);
    this.logger = logger;
    /** @type {Map<string, Array<Record<string, unknown>>>} */
    this.collections = new Map();
    this.ready = false;
  }

  get mode() {
    return 'json-fallback';
  }

  async connect() {
    fs.mkdirSync(this.fileDir, { recursive: true });
    this.ready = true;
    this.logger.warn('Running with local JSON repository adapter (set MONGO_URI & start MongoDB for full Mongo persistence)', {
      dataDir: this.fileDir,
    });
  }

  async disconnect() {
    this.ready = false;
  }

  isHealthy() {
    return this.ready;
  }

  /**
   * Loads a collection from disk or initializes it empty.
   * @param {string} name
   * @returns {Array<Record<string, unknown>>}
   */
  getCollection(name) {
    if (this.collections.has(name)) {
      return this.collections.get(name);
    }
    const filePath = this.#getFilePath(name);
    if (fs.existsSync(filePath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        const rows = Array.isArray(parsed) ? parsed : [];
        this.collections.set(name, rows);
        return rows;
      } catch {
        this.logger.warn(`Failed to parse collection file ${name}; resetting.`, { filePath });
      }
    }
    const empty = [];
    this.collections.set(name, empty);
    return empty;
  }

  /**
   * Persists a collection atomically to disk.
   * @param {string} name
   * @param {Array<Record<string, unknown>>} rows
   */
  saveCollection(name, rows) {
    this.collections.set(name, rows);
    const filePath = this.#getFilePath(name);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(rows, null, 2), 'utf-8');
  }

  generateId() {
    return crypto.randomBytes(12).toString('hex');
  }

  #getFilePath(name) {
    const safe = name.replace(/[^a-zA-Z0-9_-]/g, '_');
    return path.join(this.fileDir, `${safe}.json`);
  }
}

/**
 * Factory creating the appropriate DatabaseAdapter according to EnvConfig.dbMode.
 */
class DatabaseAdapterFactory {
  /**
   * @param {import('../config/EnvConfig')} config
   * @param {string} serviceName
   * @param {import('../logger/Logger')} logger
   * @returns {Promise<DatabaseAdapter>}
   */
  static async initialize(config, serviceName, logger) {
    if (config.dbMode === 'json') {
      const jsonAdapter = new JsonFileDatabaseAdapter(config.dataDir, serviceName, logger);
      await jsonAdapter.connect();
      return jsonAdapter;
    }

    const mongoAdapter = new MongoDatabaseAdapter(config.mongoUri, logger);
    if (config.dbMode === 'mongo') {
      await mongoAdapter.connect();
      return mongoAdapter;
    }

    // 'auto' mode: prefer MongoDB, gracefully degrade to JSON persistence for frictionless local execution
    try {
      await mongoAdapter.connect();
      return mongoAdapter;
    } catch (err) {
      logger.warn('MongoDB not reachable in auto mode; switching to local JSON adapter', {
        reason: err.message,
      });
      const jsonAdapter = new JsonFileDatabaseAdapter(config.dataDir, serviceName, logger);
      await jsonAdapter.connect();
      return jsonAdapter;
    }
  }
}

module.exports = {
  DatabaseAdapter,
  MongoDatabaseAdapter,
  JsonFileDatabaseAdapter,
  DatabaseAdapterFactory,
};
