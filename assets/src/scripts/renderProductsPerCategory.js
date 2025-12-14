import RenderProductsPerCategoryComponent  from "./components/renderProductsPerCategoryComponent.js";

document.addEventListener("DOMContentLoaded", () => {
  let root;

  if (document.querySelector("#womenProducts")) {
    root = document.getElementById("products-section-women");
  }
  if (document.querySelector("#menProducts")) {
    root = document.getElementById("products-section-men");
  }
  if (document.querySelector("#kidsProducts")) {
    root = document.getElementById("products-section-kids");
  }

  new RenderProductsPerCategoryComponent({
    store: window.cartStore,
    root,
  });
});
