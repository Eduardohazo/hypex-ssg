class ContactInfoStore {
  constructor() {
    this.contactInfo = null;

    // Store events
    this.events = {
      saveContactInfo: [],
    };
  }

  // Notify
  emit(event, payload) {
    if (!this.events[event]) return;
    this.events[event].forEach((cb) => cb(payload));
  }

  // TODO: Save contact info on local storage also
  // Storing state on Store from Local Storage
  load() {
    const data = localStorage.getItem("contactInfo");
    return data ? JSON.parse(data) : [];
  }

  // Get current method
  getState() {
    return this.method;
  }

  // Storing state on Local Storage
  save() {
    localStorage.setItem("contactInfo", JSON.stringify(this.contactInfo));
  }

  // Set method
  set(contactInfo) {
    if (!contactInfo) return;
    this.contactInfo = contactInfo;
    this.save();
    this.emit("saveContactInfo", this.contactInfo);
  }

  // Clear selection
  clear() {
    this.method = null;
    this.emit("paymentMethodChanged", this.method);
  }

  // Subscribe
  on(event, callback) {
    if (!this.events[event]) return;
    this.events[event].push(callback);
  }

  // // Optional
  // off(event, callback) {
  //   if (!this.events[event]) return;
  //   this.events[event] = this.events[event].filter(
  //     (cb) => cb !== callback
  //   );
  // }

  // Dispatch (Actions)
  dispatch(action) {
    console.log(action);
    switch (action.type) {
      case "SAVE_CONTACT_INFO":
        this.set(action.payload);
        break;
    }
  }
}

const contactInfoStore = new ContactInfoStore();
export default contactInfoStore;
