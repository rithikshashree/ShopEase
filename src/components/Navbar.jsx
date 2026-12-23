import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ShopEase<span>.</span>
      </Link>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search products..."
        />
        <button>🔍</button>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/">Products</Link>
        <Link to="/wishlist">♡ Wishlist</Link>

        <Link to="/cart" className="cart-link">
          🛒 Cart
          <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;