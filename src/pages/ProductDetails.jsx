import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        if (!data || !data.id) {
          throw new Error("Product not found");
        }

        setProduct(data);

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Product error:", err);
          setError("Unable to load product details.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <h2 className="message">Loading product...</h2>;
  }

  if (error || !product) {
    return (
      <div className="message">
        <h2>Product Not Found!</h2>
        <p>We couldn't find this product.</p>
        <Link to="/">Back to Shopping</Link>
      </div>
    );
  }

  return (
    <div className="product-details">

      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="details-container">

        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">

          <p className="category">{product.category}</p>

          <h1>{product.title}</h1>

          <p className="details-rating">
            ⭐ {product.rating?.rate || 0}
            ({product.rating?.count || 0} reviews)
          </p>

          <h2 className="details-price">
            ${Number(product.price).toFixed(2)}
          </h2>

          <h3>Description</h3>

          <p>{product.description}</p>

          <button onClick={() => addToCart(product)}>
            Add to Cart 🛒
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;