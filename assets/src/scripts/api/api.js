// Get all products
export async function getProductsFromServer() {
  try {
    const res = await fetch(
      "http://localhost:3000/api/product/get-all-products"
    );

    // Validate response status
    if (!res.ok) {
      throw new Error(`HTTP error ${res.status}`);
    }

    // Validate status code 200
    if (res.status != 200) {
      throw new Error(`Error: ${res.status}`);
    }

    const data = await res.json();

    return data;
  } catch (err) {
    console.error("Error fetching products", err);
    return [];
  }
}

// Get product by id
export async function getProduct(id) {
  try {
    const res = await fetch(
      `http://localhost:3000/api/product/get-product/${id}`,
      {
        method: "GET",
      }
    );

    // Validate response status
    if (!res.ok) {
      throw new Error(`HTTP error ${res.status}`);
    }

    // Validate status code 200
    if (res.status != 200) {
      throw new Error(`Error: ${res.status}`);
    }

    const data = await res.json();

    return data;
  } catch (err) {
    console.error("Error fetching product", err);
    return null;
  }
}

// Login
export async function login(email, password) {
  try {
    const res = await fetch("http://localhost:3000/api/user/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      return { success: true };
    }

    return {
      success: false,
      error: "Credenciales incorrectas",
    };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      error: "Error al iniciar sesión",
    };
  }
}

// Create order
export async function createOrder(order) {
  try {
    const res = await fetch("http://localhost:3000/api/order/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(order),
    });

    // Validating status
    if (!res.ok) {
      const errorObject = await res.json() || "Error creating new order";

      throw errorObject;
    }

    const data = await res.json();

    return data;
  } catch (err) {
    throw err;
  }
}









