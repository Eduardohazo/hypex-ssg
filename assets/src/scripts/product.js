document.addEventListener("DOMContentLoaded", function () {
  function renderProduct(product) {
    const titleEl = document.querySelector(".product__title");
    const descEl = document.querySelector(".product__description");
    const priceEl = document.querySelector(".product__price");
    const imgEl = document.querySelector(".product__image");
    const addBtnEl = document.querySelector(".product__add-to-cart");

    if (titleEl) titleEl.textContent = product.name;
    if (descEl) descEl.textContent = product.description;
    if (priceEl) priceEl.textContent = `$${product.price.toFixed(2)}`;
    if (imgEl) imgEl.src = product.image || "/images/default-product.jpg";
    if(addBtnEl) addBtnEl.addEventListener("click", (e) => {
      window.addToCart(product.id_product);
    });
  }

  async function fetchProduct(id) {
    try {
      const product = await window.getProduct(id);
      console.log("Product taken form server:", product);

      renderProduct(product);
    } catch (err) {
      console.error("Error fetching product:", err);
    }
  }

  // Get the product ID from localStorage
  const productId = localStorage.getItem("selectedProductId");

  if (!productId) {
    console.error("No product ID found in localStorage");
  } else {
    fetchProduct(productId);
  }
});
