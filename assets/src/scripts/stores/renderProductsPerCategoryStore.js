import { getProductsFromServer } from "../api/api.js";
import { isValidProduct } from "../validators/productValidator.js";

class RenderProductsPerCategoryStore {
  constructor() {
    this.products = null;
    this.category = null;
    // Store events
    this.events = {
      cartChanged: [],
    };
  }

  async load(category) {
    try {
      const products = await getProductsFromServer();
      // Data validation
      if (!Array.isArray(products)) {
        console.error("API error: expected array of products");
        return [];
      }

      const valid = [];
      const invalid = [];

      for (const p of products) {
        if (isValidProduct(p)) valid.push(p);
        else invalid.push(p);
      }

      if (invalid.length > 0) {
        console.warn("⚠ Invalid products removed:", invalid);
      }

      const filtered = valid.filter((p) => p.category === category);

      this.category = filtered;
      this.products = products;

      return this.category;
    } catch (err) {
      console.log(err);
    }
  }

  get() {
    return this.product;
  }

  clear() {
    this.product = null;
  }
}

const renderProductsPerCategoryStore =
  new RenderProductsPerCategoryStore();
export default  renderProductsPerCategoryStore;
