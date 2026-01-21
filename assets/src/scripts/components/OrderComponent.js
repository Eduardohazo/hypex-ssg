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
    async function handleClick(e) {
      const btnLink = e.target.closest("[data-action]");
      if (!btnLink) return;

      const cart = cartStore.getState();

      // map to promises
      const promises = cart.map((item) => cartStore.loadProduct(item.id));

      // wait for all promises
      const cartProducts = await Promise.all(promises);
      const cartItems = cartProducts.map((product) => {
        const item = cart.find((i) => i.id === product.id_product); // o product.id según tu API
        return {
          productId: product.id_product,
          qty: item ? item.qty : 0,
          price: product.price,
        };
      });

      orderStore.dispatch({
        type:
          btnLink.dataset.action === "create-pending-order"
            ? "CREATE_ORDER"
            : "REMOVE_ORDER",
        payload: {
          id_order: `ORD-${Date.now()}`,
          status:
            btnLink.dataset.action === "create-pending-order"
              ? "CREATED"
              : "CANCELED",
          // 1 minut
          expiresAt: new Date(Date.now() + 1 * 60 * 1000).toISOString(),
          // 20 minutes
          // expiresAt: new Date(Date.now() + 20 * 60 * 1000).toISOString(),
          items: cartItems,
        },
      });
    }

    async function renderOrder(cart) {
      try {
        cart = cart ?? cartStore.getState();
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
            <td class="order__data" data-label="Total">$${
              product.price * item.qty
            }</td>
            <td class="order__data" data-label="Status">${
              orderStore.getState()?.status ?? "----"
            }</td>
          `;

          fragment.appendChild(tr);
          total += product.price * item.qty;
        }

        orderTableBody.innerHTML = "";
        orderTableBody.appendChild(fragment);

        orderGrandTotal.textContent = "$" + total.toFixed(2);
      } catch (err) {}
    }

    // Event delegation
    root.addEventListener("click", handleClick);

    // Subscribe
    orderStore.on("createdOrder", renderOrder);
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
