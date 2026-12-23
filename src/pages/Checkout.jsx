import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cart, setCart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = (e) => {
    e.preventDefault();

    alert("Your order has been placed successfully! Thank you for shopping with ShopEase.");

    setCart([]);
    navigate("/");
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>No items to checkout!</h2>
        <Link to="/" className="continue-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-heading">
        <span>ALMOST YOURS</span>
        <h1>Complete Your Order</h1>
        <p>Just a few details before your shopping journey is complete.</p>
      </div>

      <div className="checkout-container">
        <form className="checkout-form" onSubmit={placeOrder}>
          <h2>Delivery Details</h2>

          <label>Full Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            required
          />

          <label>Delivery Address</label>
          <textarea
            placeholder="Enter your complete address"
            rows="4"
            required
          />

          <button type="submit">Place Order →</button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>{item.title} × {item.quantity}</span>
              <strong>
                ${(item.price * item.quantity).toFixed(2)}
              </strong>
            </div>
          ))}

          <hr />

          <h3>Total: ${total.toFixed(2)}</h3>
        </div>
      </div>
    </div>
  );
}

export default Checkout;