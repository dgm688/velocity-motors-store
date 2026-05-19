import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

function EditProductPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  // Fetch selected product
  useEffect(() => {
    fetch(`http://localhost:3001/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        setDescription(data.description);
        setCategory(data.category);
        setPrice(data.price);
      });
  }, [id]);

  // Update product
  function handleSubmit(e) {
    e.preventDefault();

    const updatedProduct = {
      name,
      description,
      category,
      price: Number(price),
    };

    fetch(`http://localhost:3001/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedProduct),
    }).then(() => {
      navigate("/shop");
    });
  }

  return (
    <div>
      <Navbar />

      <main>
        <h2>Edit Product</h2>

        <form onSubmit={handleSubmit} className="product-form">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <button type="submit">
            Update Product
          </button>
        </form>
      </main>
    </div>
  );
}

export default EditProductPage;