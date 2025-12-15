import productStore  from "../stores/productStore.js";
import cartStore from "../stores/cartStore.js";

const ProductComponent = (function () {
  const Constructor = function (options) {
    this.el = document.querySelector(options.el);
    this.data = options.data || {};
    this.template = options.template;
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

    // Events
    function handleClick(e) {
      if (addBtnEl != e.target) return;

      cartStore.dispatch({
        type: "ADD_TO_CART",
        payload: { id_product: productId },
      });
    }

    const renderProduct = (product) => {
      titleEl.textContent = product.title;
      descEl.textContent = product.description;
      priceEl.textContent = `$${product.price.toFixed(2)}`;
      imgEl.src = product.image || "/images/default-product.jpg";
    };

    // Event delegation (una sola vez)
    root.addEventListener("click", handleClick);

    // Subscribe
    cartStore.on("cartChanged", updateCounter);
    // const category = await renderProductsPerCategoryStore.load(page);
    // await renderProducts(category);
    // Initial render updates
    (async () => {
      try {
        const productId = localStorage.getItem("selectedProductId");
        if (!productId) return;
        const product = await productStore.load(productId);
        renderProduct(product);
      } catch (err) {
        console.error(err);
        const container = document.querySelector(`.product__container`);
        if (container) {
          container.innerHTML = "<p>Failed to load product.</p>";
        }
      }
    })();

    updateCounter(cartStore.getState());

    // Cleanup function
    return () => {
      root.removeEventListener("click", handleClick);
    };
  };

  return Constructor;
})();

export default ProductComponent;
