import { getProduct } from "../api/api.js";

const ProductComponent = (function () {
  const Constructor = function (options) {
    this.el = document.querySelector(options.el);
    this.data = options.data || {};
    this.template = options.template;
    this.store = options.store || window.cartStore;
  };

  // Render UI
  Constructor.prototype.render = function () {
    if (!this.el) return;
    this.el.innerHTML = this.template;
    this.mount();
  };

  // Mount = lógica + eventos
  Constructor.prototype.mount = function () {
    const root = this.el;
    if (!root) return;

    const titleEl = root.querySelector(".product__title");
    const descEl = root.querySelector(".product__description");
    const priceEl = root.querySelector(".product__price");
    const imgEl = root.querySelector(".product__image");
    const addBtnEl = root.querySelector(".product__add-to-cart");
    const counter = document.getElementById("floatingCartCount");

    const productId = localStorage.getItem("selectedProductId");

    const updateCounter = (cart) => {
      if (!counter) return;
      counter.textContent = cart.reduce((s, i) => s + i.qty, 0);
    };

    const renderProduct = (product) => {
      titleEl.textContent = product.title;
      descEl.textContent = product.description;
      priceEl.textContent = `$${product.price.toFixed(2)}`;
      imgEl.src = product.image || "/images/default-product.jpg";
    };

    addBtnEl.addEventListener("click", () => {
      this.store.dispatch({
        type: "ADD_TO_CART",
        payload: { id_product: productId },
      });
    });

    this.store.on("cartChanged", updateCounter);
    updateCounter(this.store.getState());

    (async () => {
      if (!productId) return;
      const product = await getProduct(productId);
      renderProduct(product);
    })();
  };

  return Constructor;
})();

export default ProductComponent;
