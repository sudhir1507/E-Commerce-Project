export const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div>
        <h3>ShopVerse</h3>
        <p>Your one-stop destination for quality products at great prices.</p>
      </div>
      <div>
        <h4>Quick Links</h4>
        <ul>
          <li><a href="/products">All Products</a></li>
          <li><a href="/cart">Shopping Cart</a></li>
          <li><a href="/orders">My Orders</a></li>
        </ul>
      </div>
      <div>
        <h4>Support</h4>
        <ul>
          <li>Help Center</li>
          <li>Returns & Refunds</li>
          <li>Contact Us</li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} ShopVerse. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
