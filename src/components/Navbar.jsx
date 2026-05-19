import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h1>Velocity Motors</h1>

      <div>
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;