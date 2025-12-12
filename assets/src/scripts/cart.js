window.getCart = function () {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

window.saveCart = function (cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
};

window.addToCart = function (productId) {
  let cart = window.getCart();
  const item = cart.find((p) => p.id === productId);

  if (item) item.qty++;
  else cart.push({ id: productId, qty: 1 });

  saveCart(cart);
  updateFloatingCart();
};

window.removeFromCart = function (productId) {
  let cart = window.getCart();
  const item = cart.find((p) => p.id === productId);

  if (!item) return;

  item.qty--;
  if (item.qty <= 0) {
    cart = cart.filter((p) => p.id !== productId);
  }

  saveCart(cart);
  updateFloatingCart();
};

window.attachCartButtonEvents = function () {
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id, 10);
      window.addToCart(id);
    });
  });

  document.querySelectorAll(".remove-from-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id, 10);
      window.removeFromCart(id);
    });
  });
};

window.renderCart = async function () {
  const cart = window.getCart();
  const cartList = document.getElementById("cartList");
  const cartTotal = document.getElementById("cartTotal");

  if (!cartList) return;

  const fragment = document.createDocumentFragment();
  let total = 0;

  for (const item of cart) {
    const product = await window.getProduct(item.id);

    const cartItem = document.createElement("div");
    cartItem.className = "cart__item";
    cartItem.innerHTML = `
      <p>Title: ${product.title}</p>
      <p>Price: $${product.price} MXN</p>
      <p>Qty: ${item.qty}</p>
      <div class="products__actions">
        <button class="remove-from-cart" data-id="${product.id_product}">−</button>
        <button class="add-to-cart" data-id="${product.id_product}">+</button>
      </div>
    `;

    fragment.appendChild(cartItem);

    total += product.price * item.qty;
  }

  cartList.innerHTML = ""; // clear once
  cartList.appendChild(fragment); // append all at once

  cartTotal.textContent = "$" + total;
  attachCartButtonEvents();
};

window.updateFloatingCart = function () {
  const counter = document.getElementById("floatingCartCount");
  if (!counter) return;

  const cart = window.getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  counter.textContent = totalQty;
};

// Calls
// update on page load
updateFloatingCart();
renderCart();
