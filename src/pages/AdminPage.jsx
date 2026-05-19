import { useState } from "react";

import Navbar from "../components/Navbar";

function AdminPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();

    const newProduct = {
      name,
      description,
      category,
      price: Number(price),
    };

    // Send POST request to backend
    fetch("http://localhost:3001/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Product added:", data);

        // Clear form after submission
        setName("");
        setDescription("");
        setCategory("");
        setPrice("");
      });
  }

  return (
    <div>
      <Navbar />

      <main>
        <h2>Admin Dashboard</h2>

        <form onSubmit={handleSubmit} className="product-form">
          <input
            type="text"
            placeholder="Product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <button type="submit">Add Product</button>
        </form>
      </main>
    </div>
  );
}

export default AdminPage;