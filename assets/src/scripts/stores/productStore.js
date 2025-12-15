import { getProduct } from "../api/api.js";
import { isValidProduct } from "../validators/productValidator.js";

class ProductStore {
  constructor() {
    this.product = null;
    // Store events
    this.events = {
      cartChanged: [],
    };
  }

  async load(productId) {
    if (!productId) return null;

    const product = await getProduct(productId);

    // API shape validation
    if (typeof product !== "object" || product === null) {
      console.error("API error: expected product object", product);
      return null;
    }

    // Business validation
    if (!isValidProduct(product)) {
      console.warn("⚠ Invalid product removed:", product);
      return null;
    }

    // Store it on store/state
    this.product = product;

    return this.product;
  }

  get() {
    return this.product;
  }

  clear() {
    this.product = null;
  }
}

const productStore = new ProductStore();
export default  productStore;
