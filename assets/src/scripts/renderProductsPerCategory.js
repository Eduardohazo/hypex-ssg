import RenderProductsPerCategoryComponent  from "./components/renderProductsPerCategoryComponent.js";

document.addEventListener("DOMContentLoaded", () => {
  let root;

  if (document.querySelector("#womenProducts")) {
    root = document.getElementById("womenProducts");
  }
  if (document.querySelector("#menProducts")) {
    root = document.getElementById("menProducts");
  }
  if (document.querySelector("#kidsProducts")) {
    root = document.getElementById("kidsProducts");
  }

  new RenderProductsPerCategoryComponent({
    el: root,
    data: {},
    template: ``
  }).render();
});
