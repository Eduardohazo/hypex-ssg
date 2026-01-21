import { getProduct, createOrder } from "../api/api.js";
import { isValidProduct } from "../validators/productValidator.js";
import errorStore from "./errorStore.js";

class OrderStore {
  constructor() {
    this.order = this.load();

    // Store events
    this.events = {
      createdOrder: [],
    };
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

  // TODO: Is this a getter?
  totalQty() {
    return this.order.items.reduce((sum, item) => sum + item.qty, 0);
  }

  // Buisness logic
  // TODO: bl
  async createPendingOrder(order) {
    try {
      let res = await createOrder(order);
      // Setting order on local storage
      this.set(res.data);
      // Updating UI handlers
      this.emit("createdOrder");
    } catch (err) {
      errorStore.setError(err);
    }
  }

  // Emit / Notify
  emit(eventName) {
    this.events[eventName].forEach((listener) => {
      listener(this.order);
    });
  }

  // Storing state on Store from Local Storage
  load() {
    const data = localStorage.getItem("order");
    return data ? JSON.parse(data) : [];
  }

  // TODO: Is this a getter?
  getState() {
    this.order = this.load();
    return this.order;
  }

  // Storing state on Local Storage
  save() {
    localStorage.setItem("order", JSON.stringify(this.order));
  }

  set(order) {
    localStorage.setItem("order", JSON.stringify(order));
  }

  // Subscribe (LISTENER)
  on(eventName, listener) {
    this.events[eventName].push(listener);

    // cleanup opcional
    return () => {
      this.events[eventName] = this.events[eventName].filter(
        (l) => l !== listener
      );
    };
  }

  // Dispatch (Actions)
  dispatch(action) {
    switch (action.type) {
      case "CREATE_ORDER":
        this.createPendingOrder(action.payload);
        break;
      case "REMOVE_ORDER":
        // TODO: Fix existing orders consistency
        this.set(action.payload);
        break;
    }
  }
}

const orderStore = new OrderStore();
export default orderStore;
