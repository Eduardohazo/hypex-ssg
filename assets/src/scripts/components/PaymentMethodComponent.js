// components/PaymentMethodComponent.js
import paymentMethodStore from "../stores/paymentMethodStore.js";
import cartStore from "../stores/cartStore.js";

const PaymentMethodComponent = (function () {
  const Constructor = function (options) {
    this.el = document.querySelector(options.el);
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

    const counter = document.getElementById("floatingCartCount");

    const updateCounter = (cart) => {
      if (!counter) return;
      counter.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    };

    function navigate() {
      window.location.href = "./order.html";
    }

    function handleSubmit(e) {
      const $submitBtn = e.target.closest(".payment-method__submit");
      if (!$submitBtn) return;

      e.preventDefault();

      navigate();
    }

    // Handle payment selection
    const handleClick = (e) => {
      const input = e.target.closest("[data-action='select-payment']");
      if (!input) return;

      // Update store
      paymentMethodStore.dispatch({
        type: "SELECT_PAYMENT",
        payload: { method: input.value },
      });
    };

    // Render selected method
    const renderPaymentMethod = (method) => {
      root.querySelectorAll("input[name='paymentMethod']").forEach((input) => {
        input.checked = input.value === method;
      });
      console.log(paymentMethodStore.method);
    };

    // Subscritions and events
    root.addEventListener("click", handleClick);
    root.addEventListener("click", handleSubmit);

    cartStore.on("cartChanged", updateCounter);
    paymentMethodStore.on("paymentMethodChanged", renderPaymentMethod);

    // Initial rendeer
    updateCounter(cartStore.getState());
    renderPaymentMethod(paymentMethodStore.get());

    // Cleanup optional
    return () => {
      root.removeEventListener("click", handleClick);
      cartStore.off("cartChanged", updateCounter);
      paymentMethodStore.off("paymentMethodChanged", renderPaymentMethod);
    };
  };

  return Constructor;
})();

export default PaymentMethodComponent;
