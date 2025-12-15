import orderStore from "../stores/orderStore.js";
import cartStore from "../stores/cartStore.js";

const OrderComponent = (function () {
  const Constructor = function (options) {
    this.el = document.querySelector(options.el);
    this.data = options.data || {};
    this.template = options.template;
    this.store = orderStore;
  };

  // Render UI
  Constructor.prototype.render = function () {
    if (!this.el) return;
    this.el.innerHTML = this.template;
    // Mount
    this.mount();
  };

  // Mount = lógica + eventos
  Constructor.prototype.mount = function () {
    const root = this.el;
    if (!root) return;

    const orderTableBody = root.querySelector("#orderTableBody");
    const orderGrandTotal = root.querySelector("#orderGrandTotal");
    const counter = document.getElementById("floatingCartCount");

    function updateCounter(cart) {
      if (!counter) return;
      counter.textContent = cart.reduce((s, i) => s + i.qty, 0);
    }

    // Events
    function handleClick(e) {
      console.log("EVENT DELEGATION!");
      // const btn = e.target.closest("button");
      // if (!btn) return;
    }

    async function renderOrder(cart) {
      try {
        const fragment = document.createDocumentFragment();
        let total = 0;

        for (const [index, item] of cart.entries()) {
          const itemId = item.id;
          const product = await cartStore.loadProduct(itemId);

          const tr = document.createElement("tr");
          tr.className = "order__row";
          tr.innerHTML = `
            <td class="order__data" data-label="#">${index + 1}</td>
            <td class="order__data" data-label="Product">${product.title}</td>
            <td class="order__data" data-label="Quantity">${item.qty}</td>
            <td class="order__data" data-label="Price">$${product.price}</td>
            <td class="order__data" data-label="Total">$${product.price * item.qty}</td>
            <td class="order__data" data-label="Status">Pending...</td>
          `;

          fragment.appendChild(tr);
          total += product.price * item.qty;
        }

        orderTableBody.innerHTML = "";
        console.log(fragment);
        orderTableBody.appendChild(fragment);

        orderGrandTotal.textContent = "$" + total;
      } catch (err) {}
    }

    // Event delegation (una sola vez)
    root.addEventListener("click", handleClick);

    // Subscribe
    cartStore.on("cartChanged", renderOrder);
    cartStore.on("cartChanged", updateCounter);

    // Initial render updates
    renderOrder(cartStore.getState());
    updateCounter(cartStore.getState());

    // Cleanup function to use optionaly
    return () => {
      root.removeEventListener("click", handleClick);
    };
  };

  return Constructor;
})();

export default OrderComponent;
