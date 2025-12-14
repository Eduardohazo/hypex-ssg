
import { getProductsFromServer } from "../api/api.js";

function RenderProductsPerCategoryComponent({ store, root }) {
  if (!root) return;

  const counter = document.getElementById("floatingCartCount");

  // ---------- helpers ----------

  function detectPage() {
    if (root.querySelector("#womenProducts")) return "women";
    if (root.querySelector("#menProducts")) return "men";
    if (root.querySelector("#kidsProducts")) return "kids";
    return null;
  }

  function updateCounter(cart) {
    if (!counter) return;
    counter.textContent = cart.reduce((s, i) => s + i.qty, 0);
  }

  // ---------- render ----------

  async function renderProducts(list, targetId) {
    console.log('Porducts per category form server: ', list);
    const container = root.querySelector(`#${targetId}`);
    if (!container) return;

    const fragment = document.createDocumentFragment();

    list.forEach((p) => {
      const div = document.createElement("div");
      div.className = "products__item";
      div.dataset.productId = p.id_product;

      div.innerHTML = `
        <img class="products__image" src="${p.image}" alt="${p.title}" />
        <h3 class="products__title">${p.title}</h3>
        <p class="products__price">$${p.price}</p>

        <div class="products__actions">
          <button data-action="remove" data-id="${p.id_product}">−</button>
          <button data-action="add" data-id="${p.id_product}">+</button>
        </div>

        <div>
          <a href="./product.html" data-action="select" data-id="${p.id_product}">
            Go to product
          </a>
        </div>
      `;

      fragment.appendChild(div);
    });

    container.innerHTML = "";
    container.appendChild(fragment);
  }

  // ---------- events ----------

  function handleClick(e) {
    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;

    const id = actionEl.dataset.id;

    switch (actionEl.dataset.action) {
      case "add":
        store.dispatch({
          type: "ADD_TO_CART",
          payload: { id_product: id },
        });
        break;

      case "remove":
        store.dispatch({
          type: "REMOVE_FROM_CART",
          payload: { id_product: id },
        });
        break;

      case "select":
        localStorage.setItem("selectedProductId", JSON.stringify(+id));
        break;
    }
  }

  // ---------- init ----------
  async function init() {
    const page = detectPage();
    if (!page) return;

    try {
      const products = await getProductsFromServer();
      const filtered = products.filter((p) => p.category === page);

      await renderProducts(filtered, `${page}Products`);
    } catch (err) {
      console.error(err);
      const container = root.querySelector(`#${page}Products`);
      if (container) {
        container.innerHTML = "<p>Failed to load products.</p>";
      }
    }
  }

  // ---------- wiring ----------

  root.addEventListener("click", handleClick);
  store.on("cartChanged", updateCounter);

  updateCounter(store.getState());
  init();

  // ---------- cleanup ----------

  return () => {
    root.removeEventListener("click", handleClick);
  };
}

export default RenderProductsPerCategoryComponent;