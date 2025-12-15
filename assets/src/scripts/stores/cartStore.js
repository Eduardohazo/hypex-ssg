import { getProduct } from "../api/api.js";
import { isValidProduct } from "../validators/productValidator.js";


class CartStore {
  // 1. INCLUIRLO

  constructor() {
    this.cart = this.load();

    // Store events
    this.events = {
      cartChanged: [],
    };
  }

  // Storing state on Store from Local Storage
  load() {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : [];
  }

  // Storing state on Store from Local Storage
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
    localStorage.setItem("cart", JSON.stringify(this.cart));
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
    switch (action.type) {
      case "ADD_TO_CART":
        this.addToCart(action.payload);
        break;

      case "REMOVE_FROM_CART":
        this.removeFromCart(action.payload);
        break;
    }
  }

  // Buisness logic
  addToCart(payload) {
    const item = this.cart.find((p) => {
      return p.id === payload.id_product;
    });

    if (item) item.qty++;
    else this.cart.push({ id: payload.id_product, qty: 1 });

    this.save();
    this.emit("cartChanged");
  }

  removeFromCart(payload) {
    const item = this.cart.find((p) => {
      return p.id === payload.id_product;
    });

    if (!item) return;

    item.qty--;
    if (item.qty <= 0) {
      this.cart = this.cart.filter((p) => p.id !== payload.id_product);
    }

    this.save();
    this.emit("cartChanged");
  }

  // TODO: Is this a getter?
  getState() {
    return this.cart;
  }
  // TODO: Is this a getter?
  totalQty() {
    return this.cart.reduce((sum, item) => sum + item.qty, 0);
  }
}

const cartStore = new CartStore();
export default cartStore;
