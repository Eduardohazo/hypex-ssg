// import CartComponent  from "./components/cart.js";

// document.addEventListener("DOMContentLoaded", () => {
//   const root = document.getElementById("cart-wrapper");

//   new CartComponent({
//     store: window.cartStore,
//     root,
//   });
// });

import CartComponent from "./components/cart.js";

document.addEventListener("DOMContentLoaded", () => {
  new CartComponent({
    el: "#cart-wrapper",
    data: {},
    template: `
    <section class="cart">
      <div class="cart__container">
        <h1 class="cart__title">Your Cart</h1>

        <div class="cart__list" id="cartList">
          <!-- JS will inject items here -->
        </div>

        <div class="cart__summary">
          <p class="cart__summary-label">Total:</p>
          <p class="cart__summary-total" id="cartTotal">$0</p>
        </div>
      </div>
    </section>
    `,
  }).render();
});
