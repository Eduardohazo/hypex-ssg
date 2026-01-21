class ThankyouPageStore {
  constructor() {
    this.state = null;
  }

  emit(event, payload) {
    if (!this.events[event]) return;
    this.events[event].forEach((cb) => cb(payload));
  }

  load() {
    const data = localStorage.getItem("");
    return data ? JSON.parse(data) : null;
  }

  getState() {
    return this.state || this.load();
  }

  save() {
    localStorage.setItem("", JSON.stringify(this.state));
  }

  set(state) {
    if (!state) return;

    this.state = "";
    this.save();
    this.emit("", this.state);
  }

  on(event, callback) {
    if (!this.events[event]) return;
    this.events[event].push(callback);
  }

  dispatch(action) {
    switch (action.type) {
      case "":
        this.set(action.payload);
        break;
    }
  }

  clear() {
    this.shipping = null;
    localStorage.removeItem("");
    this.emit("", null);
  }
}

const thankyouPageStore = new ThankyouPageStore();
export default thankyouPageStore;
