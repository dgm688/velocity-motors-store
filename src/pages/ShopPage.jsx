import { useState } from "react";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

import useFetchProducts from "../hooks/useFetchProducts";

function ShopPage() {
  const [products, setProducts] = useFetchProducts(
    "http://localhost:3001/products"
  );

  const [searchTerm, setSearchTerm] = useState("");

  // Delete product
  function handleDelete(id) {
    fetch(`http://localhost:3001/products/${id}`, {
      method: "DELETE",
    }).then(() => {
      const updatedProducts = products.filter(
        (product) => product.id !== id
      );

      setProducts(updatedProducts);
    });
  }

  // Filter products based on search input
  const filteredProducts = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      <main>
        <h2>Shop Products</h2>

        <input
          type="text"
          placeholder="Search products..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="products-container">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              handleDelete={handleDelete}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default ShopPage;