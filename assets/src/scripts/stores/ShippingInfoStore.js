class ShippingStore {
  constructor() {
    this.shipping = null;

    this.events = {
      saveShippingInfo: [],
    };
  }

  emit(event, payload) {
    if (!this.events[event]) return;
    this.events[event].forEach((cb) => {cb(payload)});
  }

  load() {
    const data = localStorage.getItem("shipping");
    return data ? JSON.parse(data) : null;
  }

  getState() {
    return this.shipping || this.load();
  }

  save() {
    localStorage.setItem("shipping", JSON.stringify(this.shipping));
  }

  set(shipping) {
    if (!shipping) return;

    this.shipping = shipping;
    this.save();
    this.emit("saveShippingInfo", this.shipping);
  }

  on(event, callback) {
    console.log(callback);
    if (!this.events[event]) return;
    this.events[event].push(callback);
  }

  dispatch(action) {
    switch (action.type) {
      case "SAVE_SHIPPING":
        this.set(action.payload);
        break;
    }
  }

  clear() {
    this.shipping = null;
    localStorage.removeItem("shipping");
    this.emit("saveShippingInfo", null);
  }
}

const shippingStore = new ShippingStore();
export default shippingStore;
