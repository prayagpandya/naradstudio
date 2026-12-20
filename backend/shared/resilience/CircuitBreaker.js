/**
 * @fileoverview Circuit Breaker state machine preventing cascading failures across microservices.
 * Transitions: CLOSED -> OPEN (after failureThreshold) -> HALF_OPEN (after resetTimeoutMs) -> CLOSED.
 */

const { ServiceUnavailableError } = require('../errors/AppError');

const CircuitState = Object.freeze({
  CLOSED: 'CLOSED',
  OPEN: 'OPEN',
  HALF_OPEN: 'HALF_OPEN',
});

class CircuitBreaker {
  /**
   * @param {string} serviceName
   * @param {object} [options={}]
   * @param {number} [options.failureThreshold=4] - Consecutive failures before tripping open.
   * @param {number} [options.resetTimeoutMs=15000] - Cooldown before probing downstream health.
   * @param {number} [options.timeoutMs=6000] - Per-request timeout guard.
   */
  constructor(serviceName, options = {}) {
    this.serviceName = serviceName;
    this.failureThreshold = options.failureThreshold ?? 4;
    this.resetTimeoutMs = options.resetTimeoutMs ?? 15_000;
    this.timeoutMs = options.timeoutMs ?? 6_000;

    this.state = CircuitState.CLOSED;
    this.failureCount = 0;
    this.lastFailureTime = 0;
    this.totalCalls = 0;
    this.totalFailures = 0;
  }

  /**
   * Executes an async operation inside the circuit breaker boundary.
   * @template T
   * @param {() => Promise<T>} operation
   * @returns {Promise<T>}
   */
  async execute(operation) {
    this.totalCalls += 1;

    if (this.state === CircuitState.OPEN) {
      const elapsed = Date.now() - this.lastFailureTime;
      if (elapsed >= this.resetTimeoutMs) {
        this.state = CircuitState.HALF_OPEN;
      } else {
        throw new ServiceUnavailableError(this.serviceName);
      }
    }

    try {
      const result = await this.#runWithTimeout(operation);
      this.#onSuccess();
      return result;
    } catch (error) {
      this.#onFailure();
      throw error;
    }
  }

  /**
   * Wraps the operation in a timeout promise race.
   * @template T
   * @param {() => Promise<T>} operation
   * @returns {Promise<T>}
   */
  #runWithTimeout(operation) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new ServiceUnavailableError(`${this.serviceName} (timeout)`));
      }, this.timeoutMs);

      Promise.resolve()
        .then(operation)
        .then((value) => {
          clearTimeout(timer);
          resolve(value);
        })
        .catch((err) => {
          clearTimeout(timer);
          reject(err);
        });
    });
  }

  #onSuccess() {
    this.failureCount = 0;
    this.state = CircuitState.CLOSED;
  }

  #onFailure() {
    this.failureCount += 1;
    this.totalFailures += 1;
    this.lastFailureTime = Date.now();
    if (this.failureCount >= this.failureThreshold || this.state === CircuitState.HALF_OPEN) {
      this.state = CircuitState.OPEN;
    }
  }

  /**
   * Exposes current breaker telemetry for the Gateway health dashboard.
   */
  getTelemetry() {
    return {
      service: this.serviceName,
      state: this.state,
      failureCount: this.failureCount,
      totalCalls: this.totalCalls,
      totalFailures: this.totalFailures,
    };
  }
}

module.exports = { CircuitBreaker, CircuitState };
