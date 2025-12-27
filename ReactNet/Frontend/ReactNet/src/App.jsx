import { BrowserRouter, Routes, Route } from "react-router-dom";
import Products from "./Products";
import ProductSummary from "./ProductSummary";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/product/:id" element={<ProductSummary />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
