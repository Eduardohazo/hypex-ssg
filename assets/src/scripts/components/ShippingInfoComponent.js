import shippingInfoStore from "../stores/ShippingInfoStore.js";
import cartStore from "../stores/cartStore.js";
import shippingValidations from "../validators/shippingInfoValidator.js ";

const ShippingComponent = (function () {
  const Constructor = function (options) {
    console.log(options);
    this.el = document.querySelector(options.el);
    this.template = options.template;
    this.store = shippingInfoStore;
  };

  Constructor.prototype.render = function () {
    if (!this.el) return;
    this.el.innerHTML = this.template;
    this.mount();
  };

  Constructor.prototype.mount = function () {
    const root = this.el;
    console.log(root);
    if (!root) return;

    const container = root.querySelector(".shipping-info__container");
    const counter = document.getElementById("floatingCartCount");

    function updateCounter(cart) {
      if (!counter) return;
      counter.textContent = cart.reduce((s, i) => s + i.qty, 0);
    }

    function navigate () {
      window.location.href = "./payment-method.html";
    }

    function renderShipping() {
      if (!container) return;

      const shipping = shippingInfoStore.getState();

      container.innerHTML = `
        <form class="shipping-info__form" id="shipping-info__form">

          <div class="shipping-info__field">
            <label>Address</label>
            <input
              name="address"
              type="text"
              placeholder="Street and number"
              title="Address is required"
              value="${shipping?.address || ""}"
              required
            />
          </div>

          <div class="shipping-info__field">
            <label>Postal Code</label>
            <input
              name="postalCode"
              type="text"
              placeholder="Postal code"
              title="Postal code must be 5 digits"
              pattern="^\\d{5}$"
              value="${shipping?.postalCode || ""}"
              required
            />
          </div>

          <div class="shipping-info__field">
            <label>City</label>
            <input
              name="city"
              type="text"
              placeholder="City"
              title="City accepts only letters"
              pattern="^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\\s]+$"
              value="${shipping?.city || ""}"
              required
            />
          </div>

          <div class="shipping-info__field">
            <label>Country</label>
            <input
              name="country"
              type="text"
              placeholder="Country"
              title="Country accepts only letters"
              pattern="^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\\s]+$"
              value="${shipping?.country || ""}"
              required
            />
          </div>

          <button type="submit">Continue</button>
        </form>
      `;
    }

    function handleSubmit(e) {
      const form = e.target.closest(".shipping-info__form");
      if (!form) return;

      e.preventDefault();

      const data = Object.fromEntries(new FormData(form));

      shippingInfoStore.dispatch({
        type: "SAVE_SHIPPING",
        payload: data,
      });
    }

    root.addEventListener("submit", handleSubmit);

    shippingInfoStore.on("saveShippingInfo", navigate);
    cartStore.on("cartChanged", updateCounter);

    renderShipping();
    updateCounter(cartStore.getState());

    shippingValidations();

    return () => {
      root.removeEventListener("submit", handleSubmit);
    };
  };

  return Constructor;
})();

export default ShippingComponent;




