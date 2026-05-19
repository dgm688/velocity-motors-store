import { Link } from "react-router-dom";

function ProductCard({ product, handleDelete }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <p>
        <strong>Category:</strong> {product.category}
      </p>

      <p className="price">Ksh {product.price}</p>

      <div className="button-group">
        <Link to={`/edit/${product.id}`}>
          <button>Edit</button>
        </Link>

        <button onClick={() => handleDelete(product.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;