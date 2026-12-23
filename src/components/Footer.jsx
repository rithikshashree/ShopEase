import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="shopease-footer">
      <div className="footer-main">

        <div className="footer-brand">
          <h2>ShopEase<span>.</span></h2>
          <p>
            Discover your style. Find your favourites.
            Make every shopping moment special.
          </p>
          <div className="footer-socials">
            <span>Instagram</span>
            <span> | </span>
            <span>Pinterest</span>
          </div>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/">Collections</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Shopping Cart</Link>
        </div>

        <div className="footer-note">
          <span>THE SHOPEASE PROMISE</span>
          <h3>Good finds.<br />Better experiences.</h3>
          <p>Thank you for shopping with us.</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopEase. All rights reserved.</p>
        <p>Designed with ♥ for better shopping.</p>
      </div>
    </footer>
  );
}

export default Footer;