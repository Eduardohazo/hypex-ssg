import cartStore from "./stores/cartStore.js";


document.addEventListener("DOMContentLoaded", () => {
  const counter = document.getElementById("floatingCartCount");
  
  function updateCounter(cart) {
    if (!counter) return;
    counter.textContent = cart.reduce((s, i) => s + i.qty, 0);
  }
  cartStore.on("cartChanged", updateCounter);
  cartStore.emit("cartChanged");
});
