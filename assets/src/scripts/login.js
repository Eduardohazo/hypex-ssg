document.addEventListener("DOMContentLoaded", function () {
  const counter = document.getElementById("floatingCartCount");

  function updateCounter(cart) {
    if (!counter) return;
    counter.textContent = cart.reduce((s, i) => s + i.qty, 0);
  }

  document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    window.login(email, password);
  });

  window.cartStore.on("cartChanged", updateCounter);
  window.cartStore.emit("cartChanged");
});
