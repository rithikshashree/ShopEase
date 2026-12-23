import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  // Wishlist state
  const [isWishlisted, setIsWishlisted] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("shopease-wishlist") || "[]"
      );
      return saved.includes(product.id);
    } catch {
      return false;
    }
  });

  // Add or remove from wishlist
  const toggleWishlist = () => {
    let saved = [];

    try {
      saved = JSON.parse(
        localStorage.getItem("shopease-wishlist") || "[]"
      );
    } catch {
      saved = [];
    }

    let updated;

    if (saved.includes(product.id)) {
      updated = saved.filter((id) => id !== product.id);
    } else {
      updated = [...saved, product.id];
    }

    localStorage.setItem(
      "shopease-wishlist",
      JSON.stringify(updated)
    );

    setIsWishlisted(updated.includes(product.id));
  };

  return (
    <div className="product-card">
      <div className="product-image-area">

        <span className="product-label">CURATED PICK</span>

        {/* Wishlist Button */}
        <button
          className={`wishlist-btn ${
            isWishlisted ? "wishlisted" : ""
          }`}
          onClick={toggleWishlist}
          aria-label="Toggle wishlist"
        >
          {isWishlisted ? "♥" : "♡"}
        </button>

        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.title} />
        </Link>

        <Link
          to={`/product/${product.id}`}
          className="quick-view"
        >
          QUICK VIEW →
        </Link>
      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="product-title-link"
        >
          <h3>{product.title}</h3>
        </Link>

        <div className="product-bottom">
          <div>
            <p className="product-price">
              ${product.price.toFixed(2)}
            </p>

            <p className="product-rating">
              ★ {product.rating.rate} ({product.rating.count})
            </p>
          </div>

          <button onClick={() => addToCart(product)}>
            + Add
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProductCard;