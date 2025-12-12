document.addEventListener("DOMContentLoaded", async () => {
  const page = detectPage(); // woman | man | kid
  if (!page) return;

  try {
    const products = await window.getProductsFromServer();

    // Filter by real categories in your DB
    const filtered = products.filter((p) => p.category === page);

    renderProducts(filtered, `${page}Products`);
  } catch (err) {
    console.error(err);
    document.getElementById(`${page}Products`).innerHTML =
      "<p>Failed to load products.</p>";
  }
});

const attachSaveProductButtonEvents = function () {
  document.querySelectorAll(".save-product").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id, 10);
      localStorage.setItem("selectedProductId", JSON.stringify(id));
    });
  });
};

// Detect which page we're in
function detectPage() {
  if (document.getElementById("womenProducts")) return "women";
  if (document.getElementById("menProducts")) return "men";
  if (document.getElementById("kidsProducts")) return "kids";
  return null;
}

function renderProducts(list, targetId) {
  console.log("Products per category list:", list);
  const container = document.getElementById(targetId);
  if (!container) return;

  container.innerHTML = list
    .map(
      (p) => `
    <div class="products__item" data-product-id="${p.id_product}">
      <img class="products__image" src="${p.image}" alt="${p.title}" />
      <h3 class="products__title">${p.title}</h3>
      <p class="products__price">$${p.price}</p>

      <div class="products__actions">
        <button class="remove-from-cart" data-id="${p.id_product}">−</button>
        <button class="add-to-cart" data-id="${p.id_product}">+</button>
      </div>

      <div>
          <a href="./product.html" class="save-product" data-id="${p.id_product}">Go to product</a>
      </div>
    </div>
  `
    )
    .join("");

  // Activate cart buttons after render
  attachCartButtonEvents();
  // Attach saving id on local storage action to btn
  attachSaveProductButtonEvents();
}
