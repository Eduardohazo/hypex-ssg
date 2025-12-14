import ProductComponent from "./components/ProductComponent.js";

document.addEventListener("DOMContentLoaded", () => {
  new ProductComponent({
    el: "#product_wrapper",
    data: {},
    template: `
      <div class="product__container">
        <div class="product__image-wrapper">
          <img class="product__image" src="" alt="Product Image" />
        </div>
        <div class="product__info">
          <h1 class="product__title"></h1>
          <p class="product__description"></p>
          <span class="product__price"></span>
          <button class="product__add-to-cart" data-action="add">
            Add to Cart
          </button>
        </div>
      </div>
    `,
  }).render();
});
