import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { CartItem } from '../components/cart/CartItem.jsx';
import { Loader } from '../components/common/Loader.jsx';
import { Button } from '../components/common/Button.jsx';
import { formatPrice } from '../utils/format.js';

const SHIPPING = 49;
const TAX_RATE = 0.18;

export const Cart = () => {
  const { cart, loading, updateQuantity, removeFromCart } = useCart();

  if (loading) return <Loader />;

  const subtotal = cart.subtotal || 0;
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = subtotal + SHIPPING + tax;

  if (!cart.items?.length) {
    return (
      <div className="container cart-page">
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Add some products to get started.</p>
          <Link to="/products" className="btn btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.items.map((item) => (
            <CartItem
              key={item.product._id}
              item={item}
              onUpdate={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </div>
        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{formatPrice(SHIPPING)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (18%)</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Link to="/checkout">
            <Button className="btn-block">Proceed to Checkout</Button>
          </Link>
        </aside>
      </div>
    </div>
  );
};
