// templates/layoutCart.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

const pageData = JSON.parse(fs.readFileSync('./content/cart.json', 'utf8'));

export default function layoutCart() {
  const body = `
    <div class="cart-wrapper" id="cart-wrapper">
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
    </div>
  `;

  return renderPage({
    title: "Cart | " + pageData.title,
    body,
    page: "cart"
  });
}






