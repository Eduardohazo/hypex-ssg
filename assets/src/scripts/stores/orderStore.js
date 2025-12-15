import { getProduct } from "../api/api.js";
import { isValidProduct } from "../validators/productValidator.js";


class OrderStore {
  constructor() {
    this.order = this.load();

    // Store events
    this.events = {
      orderChanged: [],
    };
  }

  // Storing state on Store from Local Storage
  load() {
    const data = localStorage.getItem("order");
    return data ? JSON.parse(data) : [];
  }

  async loadProduct(itemId) {
    const product = await getProduct(itemId);

    // Data Validation
    if (typeof product !== "object") {
      console.error("API error: expected array of products");
      return {};
    }

    if (!isValidProduct(product)) {
      console.warn("⚠ Invalid products removed:", product);
    }

    return product;
  }

  // Storing state on Local Storage
  save() {
    localStorage.setItem("order", JSON.stringify(this.order));
  }

  // Subscribe (LISTENER)
  on(eventName, listener) {
    this.events[eventName].push(listener);

    // // cleanup opcional
    // return () => {
    //   this.events[eventName] =
    //     this.events[eventName].filter(l => l !== listener);
    // };
  }

  // Emit / Notify
  emit(eventName) {
    this.events[eventName].forEach((listener) => {
      listener(this.cart);
    });
  }

  // Dispatch (Actions)
  dispatch(action) {
    // switch (action.type) {
    //   case "":
    //     break;

    //   case "":
    //     break;
    // }
  }

  // Buisness logic
  // TODO: bl

  // TODO: Is this a getter?
  getState() {
    return this.order;
  }
  // TODO: Is this a getter?
  totalQty() {
    return this.cart.reduce((sum, item) => sum + item.qty, 0);
  }
}

const orderStore = new OrderStore();
export default orderStore;
