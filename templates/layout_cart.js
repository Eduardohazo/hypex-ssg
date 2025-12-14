// templates/layoutCart.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

const pageData = JSON.parse(fs.readFileSync('./content/cart.json', 'utf8'));

export default function layoutCart() {
  const body = `
    <div class="cart-wrapper" id="cart-wrapper"></div>
  `;

  return renderPage({
    title: "Cart | " + pageData.title,
    body,
    page: "cart"
  });
}













