import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Wishlist() {
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const savedIds = JSON.parse(
          localStorage.getItem("shopease-wishlist") || "[]"
        );

        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        const products = await response.json();

        setWishlistProducts(
          products.filter((product) => savedIds.includes(product.id))
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  const removeFromWishlist = (id) => {
    const updated = wishlistProducts.filter(
      (product) => product.id !== id
    );

    setWishlistProducts(updated);

    localStorage.setItem(
      "shopease-wishlist",
      JSON.stringify(updated.map((product) => product.id))
    );
  };

  if (loading) {
    return <h2 className="message">Loading wishlist...</h2>;
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-heading">
        <span>YOUR PERSONAL COLLECTION</span>
        <h1>Saved Favourites ♥</h1>
        <p>All the things you love, in one place.</p>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="empty-wishlist">
          <h2>Your wishlist is waiting!</h2>
          <p>Save your favourite products and find them here.</p>
          <Link to="/" className="continue-btn">
            Explore Collection →
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {wishlistProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />

              <button
                className="remove-wishlist"
                onClick={() => removeFromWishlist(product.id)}
              >
                Remove from Wishlist
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;