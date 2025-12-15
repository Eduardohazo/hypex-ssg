import CartComponent from "./components/CartComponent.js";

document.addEventListener("DOMContentLoaded", () => {
  new CartComponent({
    el: "#cart-wrapper",
    data: {},
    template: `
    <section class="cart">
      <div class="cart__container">
        <h1 class="cart__title">Your Cart</h1>

        <div class="cart__list" id="cartList">
          <!-- mount method on constructor will inject items here -->
        </div>

        <div class="cart__summary">
          <p class="cart__summary-label">Total:</p>
          <p class="cart__summary-total" id="cartTotal">$0</p>
        </div>

        <button class="cart__order-btn">
          <a class="cart__order-link" id="orderLink"></a>
        </button>
      </div>
    </section>
    `,
  }).render();
});
