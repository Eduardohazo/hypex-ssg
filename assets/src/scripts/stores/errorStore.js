class ErrorStore {
  constructor() {
    this.error = null;
    this.listeners = [];
  }

  setError(data) {
    this.error = {
      message: data.error.message,
      code: data.error.code || "UNKNOWN",
    };
    this.notify();
  }

  clearError() {
    this.error = null;
    this.notify();
  }

  getState() {
    return this.error;
  }

  on(fn) {
    this.listeners.push(fn);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.error));
  }
}

export default new ErrorStore();
