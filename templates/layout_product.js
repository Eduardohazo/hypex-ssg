// templates/layoutCart.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

const pageData = JSON.parse(fs.readFileSync('./content/product.json', 'utf8'));

export default function layoutCart() {
  const body = `
    <main class="product_wrapper">
      <div class="product__container">
        <div class="product__image-wrapper">
          <img class="product__image" src="" alt="Product Image" />
        </div>
        <div class="product__info">
          <h1 class="product__title"></h1>
          <p class="product__description"></p>
          <span class="product__price"></span>
          <button class="product__add-to-cart">Add to Cart</button>
        </div>
      </div>
    </main>
  `;

  return renderPage({
    title: "Product | " + pageData.title,
    body,
    page: "product"
  });
}
