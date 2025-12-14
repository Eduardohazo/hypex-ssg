import { getProduct } from "../api/api.js";

const CartComponent = (function () {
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

    const cartList = root.querySelector("#cartList");
    const cartTotal = root.querySelector("#cartTotal");
    const counter = document.getElementById("floatingCartCount");

    function updateCounter(cart) {
      if (!counter) return;
      counter.textContent = cart.reduce((s, i) => s + i.qty, 0);
    }

    function handleClick(e) {

      const btn = e.target.closest("button");
      if (!btn) return;

      cartStore.dispatch({
        type: btn.dataset.action === "add" ? "ADD_TO_CART" : "REMOVE_FROM_CART",
        payload: { id_product: btn.dataset.id },
      });
    }

    async function renderCart(cart) {
      const fragment = document.createDocumentFragment();
      let total = 0;

      for (const item of cart) {
        const product = await getProduct(item.id);

        const div = document.createElement("div");
        div.innerHTML = `
      <p>${product.title}</p>
      <p>$${product.price}</p>
      <p>${item.qty}</p>
      <button data-action="remove" data-id="${item.id}">−</button>
      <button data-action="add" data-id="${item.id}">+</button>
    `;

        fragment.appendChild(div);
        total += product.price * item.qty;
      }

      cartList.innerHTML = "";
      cartList.appendChild(fragment);

      cartTotal.textContent = "$" + total;
      updateCounter(cart);
    }

    // Event delegation (una sola vez)
    root.addEventListener("click", handleClick);

    // Subscribe
    this.store.on("cartChanged", renderCart);

    // Initial render
    renderCart(this.store.getState());

    return () => {
      root.removeEventListener("click", handleClick);
    };
  };

  return Constructor;
})();

export default CartComponent;
