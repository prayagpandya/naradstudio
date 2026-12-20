/**
 * @fileoverview Generic OOP Repository Pattern abstracting persistence behind one unified API.
 * Seamlessly executes against either a Mongoose Model or the JsonFileDatabaseAdapter.
 */

class BaseRepository {
  /**
   * @param {object} options
   * @param {string} options.collectionName - Logical collection name.
   * @param {import('mongoose').Model<any>} options.mongooseModel - Registered Mongoose model.
   * @param {import('../db/DatabaseAdapter').DatabaseAdapter} options.adapter - Active database adapter.
   */
  constructor({ collectionName, mongooseModel, adapter }) {
    if (new.target === BaseRepository) {
      throw new Error('BaseRepository is abstract and must be subclassed.');
    }
    this.collectionName = collectionName;
    this.model = mongooseModel;
    this.adapter = adapter;
  }

  get isMongo() {
    return this.adapter.mode === 'mongodb';
  }

  /**
   * Finds multiple documents with filtering, sorting, and pagination.
   * @param {Record<string, unknown>} [filter={}]
   * @param {{ sort?: Record<string, number>, skip?: number, limit?: number }} [options={}]
   * @returns {Promise<Array<Record<string, any>>>}
   */
  async findAll(filter = {}, options = {}) {
    const { sort = { order: 1, createdAt: -1 }, skip = 0, limit = 100 } = options;

    if (this.isMongo) {
      return this.model.find(filter).sort(sort).skip(skip).limit(limit).lean().exec();
    }

    const rows = this.adapter.getCollection(this.collectionName);
    const filtered = rows.filter((row) => this.#matchesFilter(row, filter));
    const sorted = this.#sortRows(filtered, sort);
    return sorted.slice(skip, skip + limit).map((row) => ({ ...row }));
  }

  /**
   * Finds a single document matching the filter criteria.
   * @param {Record<string, unknown>} filter
   * @returns {Promise<Record<string, any> | null>}
   */
  async findOne(filter) {
    if (this.isMongo) {
      return this.model.findOne(filter).lean().exec();
    }
    const rows = this.adapter.getCollection(this.collectionName);
    const match = rows.find((row) => this.#matchesFilter(row, filter));
    return match ? { ...match } : null;
  }

  /**
   * Finds a document by its unique identifier.
   * @param {string} id
   * @returns {Promise<Record<string, any> | null>}
   */
  async findById(id) {
    if (this.isMongo) {
      return this.model.findById(id).lean().exec();
    }
    return this.findOne({ _id: id });
  }

  /**
   * Creates and persists a new document.
   * @param {Record<string, any>} payload
   * @returns {Promise<Record<string, any>>}
   */
  async create(payload) {
    if (this.isMongo) {
      const created = await this.model.create(payload);
      return created.toObject();
    }

    const now = new Date().toISOString();
    const doc = {
      _id: payload._id || this.adapter.generateId(),
      ...payload,
      createdAt: payload.createdAt || now,
      updatedAt: now,
    };
    const rows = this.adapter.getCollection(this.collectionName);
    rows.push(doc);
    this.adapter.saveCollection(this.collectionName, rows);
    return { ...doc };
  }

  /**
   * Updates an existing document by ID and returns the updated document.
   * @param {string} id
   * @param {Record<string, any>} patch
   * @returns {Promise<Record<string, any> | null>}
   */
  async updateById(id, patch) {
    if (this.isMongo) {
      return this.model.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true }).lean().exec();
    }

    const rows = this.adapter.getCollection(this.collectionName);
    const index = rows.findIndex((row) => String(row._id) === String(id));
    if (index === -1) return null;

    rows[index] = {
      ...rows[index],
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    this.adapter.saveCollection(this.collectionName, rows);
    return { ...rows[index] };
  }

  /**
   * Counts documents matching the given filter.
   * @param {Record<string, unknown>} [filter={}]
   * @returns {Promise<number>}
   */
  async count(filter = {}) {
    if (this.isMongo) {
      return this.model.countDocuments(filter).exec();
    }
    const rows = this.adapter.getCollection(this.collectionName);
    return rows.filter((row) => this.#matchesFilter(row, filter)).length;
  }

  /**
   * Seeds initial records idempotently when the collection is empty.
   * @param {Array<Record<string, any>>} records
   */
  async seedIfEmpty(records) {
    const existingCount = await this.count();
    if (existingCount > 0) return false;

    if (this.isMongo) {
      await this.model.insertMany(records);
      return true;
    }

    const now = new Date().toISOString();
    const enriched = records.map((item) => ({
      _id: item._id || this.adapter.generateId(),
      ...item,
      createdAt: item.createdAt || now,
      updatedAt: now,
    }));
    this.adapter.saveCollection(this.collectionName, enriched);
    return true;
  }

  /**
   * Evaluates simple Mongo-like filter criteria for the JSON fallback store.
   * Supports exact equality, booleans, regex, and `$in`.
   */
  #matchesFilter(row, filter) {
    return Object.entries(filter).every(([key, condition]) => {
      if (condition === undefined || condition === null) return true;
      const value = row[key];

      if (condition instanceof RegExp) {
        return condition.test(String(value ?? ''));
      }
      if (typeof condition === 'object' && !Array.isArray(condition)) {
        if ('$in' in condition && Array.isArray(condition.$in)) {
          return condition.$in.includes(value);
        }
        if ('$regex' in condition) {
          const flags = condition.$options || 'i';
          return new RegExp(condition.$regex, flags).test(String(value ?? ''));
        }
      }
      return value === condition;
    });
  }

  /**
   * Multi-field deterministic sorter mirroring Mongoose sort objects.
   */
  #sortRows(rows, sort) {
    const entries = Object.entries(sort);
    if (entries.length === 0) return [...rows];

    return [...rows].sort((a, b) => {
      for (const [field, direction] of entries) {
        const av = a[field];
        const bv = b[field];
        if (av === bv) continue;
        if (av === undefined || av === null) return 1;
        if (bv === undefined || bv === null) return -1;
        const comparison = av > bv ? 1 : -1;
        return direction === -1 ? -comparison : comparison;
      }
      return 0;
    });
  }
}

module.exports = BaseRepository;
