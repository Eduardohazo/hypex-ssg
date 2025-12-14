document.addEventListener("DOMContentLoaded", () => {
  const counter = document.getElementById("floatingCartCount");
  
  function updateCounter(cart) {
    if (!counter) return;
    counter.textContent = cart.reduce((s, i) => s + i.qty, 0);
  }
  window.cartStore.on("cartChanged", updateCounter);
  window.cartStore.emit("cartChanged");
});
