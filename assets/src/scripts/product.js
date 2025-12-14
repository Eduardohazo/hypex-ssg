import { getProduct } from "./api/api.js";


document.addEventListener("DOMContentLoaded", function () {
  // Get the product ID from localStorage
  const productId = localStorage.getItem("selectedProductId");

  function updateFloatingCart(cart) {
    const counter = document.getElementById("floatingCartCount");
    if (!counter) return;

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    counter.textContent = totalQty;
  }
  function renderProduct(product) {
    const titleEl = document.querySelector(".product__title");
    const descEl = document.querySelector(".product__description");
    const priceEl = document.querySelector(".product__price");
    const imgEl = document.querySelector(".product__image");
    const addBtnEl = document.querySelector(".product__add-to-cart");

    if (titleEl) titleEl.textContent = product.title;
    if (descEl) descEl.textContent = product.description;
    if (priceEl) priceEl.textContent = `$${product.price.toFixed(2)}`;
    if (imgEl) imgEl.src = product.image || "/images/default-product.jpg";
    if(addBtnEl) addBtnEl.addEventListener("click", (e) => {
      window.cartStore.dispatch({type: "ADD_TO_CART", payload: {id_product: productId }});
    });
  }

  async function fetchProduct(id) {
    try {
      const product = await getProduct(id);
      console.log("Product taken form server:", product);

      renderProduct(product);
    } catch (err) {
      console.error("Error fetching product:", err);
    }
  }

  if (!productId) {
    console.error("No product ID found in localStorage");
  } else {
    fetchProduct(productId);
  }

  // Subscribe UI to state
  window.cartStore.on("cartChanged" ,(cart) => {
    updateFloatingCart(cart);
  });

  // Initial render
  window.cartStore.emit('cartChanged');
});
