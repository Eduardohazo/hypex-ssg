class PaymentMethodStore {
  constructor() {
    this.method = null;

    // Store events
    this.events = {
      paymentMethodChanged: [],
    };
  }

  // Notify
  emit(event, payload) {
    if (!this.events[event]) return;
    this.events[event].forEach((cb) => cb(payload));
  }

  // Storing state on Store from Local Storage
  load() {
    const data = localStorage.getItem("method");
    return data ? JSON.parse(data) : [];
  }

  // Get current method
  get() {
    return this.method;
  }

  // Storing state on Local Storage
  save() {
    localStorage.setItem("method", JSON.stringify(this.method));
  }

  // Set method
  set(data) {
    if (!["stripe", "paypal"].includes(data.method)) return;

    this.method = data.method;
    this.save();
    this.emit("paymentMethodChanged", this.method);
  }

  // // Optional
  // off(event, callback) {
  //   if (!this.events[event]) return;
  //   this.events[event] = this.events[event].filter(
  //     (cb) => cb !== callback
  //   );
  // }

  // Subscribe
  on(event, callback) {
    if (!this.events[event]) return;
    this.events[event].push(callback);
  }

  // Dispatch (Actions)
  dispatch(action) {
    switch (action.type) {
      case "SELECT_PAYMENT":
        this.set(action.payload);
        break;
    }
  }

  // Clear selection
  clear() {
    this.method = null;
    this.emit("paymentMethodChanged", this.method);
  }
}

const paymentMethodStore = new PaymentMethodStore();
export default paymentMethodStore;
