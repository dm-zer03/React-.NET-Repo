import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getProducts,
  addProduct,
  deleteProduct,
  updateProduct
} from "./Services_Temp/productService";

function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();

  // 🔹 Move this ABOVE useEffect
  async function loadProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSave = async () => {
    if (editId) {
      await updateProduct(editId, { name, price, stock });
      setEditId(null);
    } else {
      await addProduct({ name, price, stock });
    }

    await loadProducts();
    setName("");
    setPrice("");
    setStock("");
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setName(product.name);
    setPrice(product.price);
    setStock(product.stock);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />
      <input
        placeholder="Stock"
        value={stock}
        onChange={e => setStock(e.target.value)}
      />

      <button onClick={handleSave}>
        {editId ? "Update" : "Add"}
      </button>

      {editId && (
        <button
          onClick={() => {
            setEditId(null);
            setName("");
            setPrice("");
            setStock("");
          }}
        >
          Cancel
        </button>
      )}

      <hr />

      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td
                style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}
                onClick={() => navigate(`/product/${p.id}`)}
              >
                {p.name}
              </td>

              <td>{p.price}</td>
              <td>{p.stock}</td>

              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;
