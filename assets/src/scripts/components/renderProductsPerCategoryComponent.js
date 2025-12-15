import renderProductsPerCategoryStore from "../stores/renderProductsPerCategoryStore.js";
import cartStore from "../stores/cartStore.js";


const RenderProductsPerCategoryComponent = (function () {
  const Constructor = function (options) {
    this.el = options.el;
    this.template = options.template;
  };

  // Render UI
  Constructor.prototype.render = function () {
    if (!this.el) return;
    this.el.innerHTML = this.template;
    this.mount();
  };

  Constructor.prototype.mount = function () {
    const root = this.el;
    if (!root) return;

    const counter = document.getElementById("floatingCartCount");

    // Helpers
    const detectPage = () => {
      switch (root.id) {
        case "womenProducts":
          return "women";
        case "menProducts":
          return "men";
        case "kidsProducts":
          return "kids";
        default:
          return null;
      }
    };

    const updateCounter = (cart) => {
      if (!counter) return;
      counter.textContent = cart.reduce((s, i) => s + i.qty, 0);
    };

    // Events
    const handleClick = (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;

      const id = actionEl.dataset.id;

      switch (actionEl.dataset.action) {
        case "add":
          cartStore.dispatch({
            type: "ADD_TO_CART",
            payload: { id_product: id },
          });
          break;

        case "remove":
          cartStore.dispatch({
            type: "REMOVE_FROM_CART",
            payload: { id_product: id },
          });
          break;

        case "select":
          localStorage.setItem("selectedProductId", id);
          break;
      }
    };

    const renderProducts = async (list) => {
      console.log("Products by category from server:", list);
      const fragment = document.createDocumentFragment();

      list.forEach((p) => {
        const div = document.createElement("div");
        div.className = "products__item";
        div.dataset.productId = p.id_product;

        div.innerHTML = `
          <img class="products__image" src="${p.image}" alt="${p.title}" />
          <h3 class="products__title">${p.title}</h3>
          <p class="products__price">$${p.price}</p>

          <div class="products__actions">
            <button data-action="remove" data-id="${p.id_product}">−</button>
            <button data-action="add" data-id="${p.id_product}">+</button>
          </div>

          <div>
            <a href="./product.html" data-action="select" data-id="${p.id_product}">
              Go to product
            </a>
          </div>
        `;

        fragment.appendChild(div);
      });

      root.appendChild(fragment);
    };

    const init = async () => {
      const page = detectPage();
      if (!page) return;

      try {
        const category = await renderProductsPerCategoryStore.load(page);
        await renderProducts(category);
      } catch (err) {
        console.error(err);
        const container = document.querySelector(`#${page}Products`);
        if (container) {
          container.innerHTML = "<p>Failed to load products.</p>";
        }
      }
    };

    // Event delegation
    root.addEventListener("click", handleClick);

    // Subscribe
    cartStore.on("cartChanged", updateCounter);

    // Initial render updates
    init();
    updateCounter(cartStore.getState());

    // cleanup 
    return () => {
      root.removeEventListener("click", handleClick);
    };
  };

  return Constructor;
})();

export default RenderProductsPerCategoryComponent;
