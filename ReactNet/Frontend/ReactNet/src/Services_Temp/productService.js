const API_URL = "http://localhost:5072/api/Products";

export async function getProducts() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function addProduct(product) {
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });
}

export async function deleteProduct(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
}

export async function updateProduct(id, product) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });
}

export async function getProductById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return await res.json();
}
