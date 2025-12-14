// templates/layoutCart.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

const pageData = JSON.parse(fs.readFileSync('./content/product.json', 'utf8'));

export default function layoutProduct() {
  const body = `
    <div id="product_wrapper" class="product_wrapper"></div>
  `;

  return renderPage({
    title: "Product | " + pageData.title,
    body,
    page: "product"
  });
}
