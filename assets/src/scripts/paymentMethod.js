import PaymentMethodComponent from "./components/PaymentMethodComponent.js";

document.addEventListener("DOMContentLoaded", () => {
  new PaymentMethodComponent({
    el: "#payment-method-wrapper",
    data: {},
    template: `
    <section class="payment-method">
      <div class="payment-method__container">
        <h1 class="payment-method__title">
          Select a Payment Method
        </h1>

        <div class="payment-method__options">

          <label class="payment-method__option">
            <input
              type="radio"
              name="paymentMethod"
              value="stripe"
              data-action="select-payment"
            />
            <span class="payment-method__label">
              Stripe
            </span>
          </label>

          <label class="payment-method__option">
            <input
              type="radio"
              name="paymentMethod"
              value="paypal"
              data-action="select-payment"
            />
            <span class="payment-method__label">
              PayPal
            </span>
          </label>

          <button type="submit" class="payment-method__submit">Continue</button>

        </div>
      </div>
    </section>
    `,
  }).render();
});
