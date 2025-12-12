import { isValidProduct } from "../validators/productValidator.js";

window.getProductsFromServer = async function () {
  try {
    const res = await fetch(
      "http://localhost:3000/api/product/get-all-products"
    );
    const data = await res.json();

    if (!Array.isArray(data)) {
      console.error("API error: expected array of products");
      return [];
    }

    const valid = [];
    const invalid = [];

    for (const p of data) {
      if (isValidProduct(p)) valid.push(p);
      else invalid.push(p);
    }

    if (invalid.length > 0) {
      console.warn("⚠ Invalid products removed:", invalid);
    }

    return valid;
  } catch (err) {
    console.error("Error fetching products", err);
    return [];
  }
};

window.getProduct = async function (id) {
  try {
    const res = await fetch(
      `http://localhost:3000/api/product/get-product/${id}`,
      {
        method: "GET",
      }
    );

    const data = await res.json();

    return data;
  } catch (err) {
    console.error("Error fetching product", err);
    return [];
  }
};

window.login = async function (email, password) {
  try {
    const res = await fetch("http://localhost:3000/api/user/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      location.href = "./";
    } else {
      alert("Credenciales incorrectas");
    }
  } catch (err) {
    console.error(err);
    alert("Error al iniciar sesión");
  }
};
