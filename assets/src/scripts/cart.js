import CartComponent  from "./components/cart.js";


document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("cart-wrapper");

  new CartComponent({
    store: window.cartStore,
    root,
  });
});
