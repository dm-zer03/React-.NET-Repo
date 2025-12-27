import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "./Services_Temp/productService";

function ProductSummary() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  // 🔹 Move this ABOVE useEffect
  async function loadProduct() {
  try {
    console.log("Fetching product with id:", id);

    const data = await getProductById(id);
    console.log("API Response:", data);

    if (!data) {
      console.warn("No product found for id:", id);
    }

    setProduct(data);
  } catch (err) {
    console.error("Error loading product:", err);
  }
}


  useEffect(() => {
    loadProduct();
  }, [id]); // 👍 also add id as dependency

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Product Summary</h2>

      <p><b>ID:</b> {product.id}</p>
      <p><b>Name:</b> {product.name}</p>
      <p><b>Price:</b> {product.price}</p>
      <p><b>Stock:</b> {product.stock}</p>

      <button onClick={() => navigate("/")}>Back to Products</button>
    </div>
  );
}

export default ProductSummary;
