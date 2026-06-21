import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderApi } from '../api/orderApi.js';
import { useCart } from '../context/CartContext.jsx';
import { Button } from '../components/common/Button.jsx';
import { formatPrice } from '../utils/format.js';

const initialAddress = {
  fullName: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'India',
  phone: '',
};

export const Checkout = () => {
  const { cart, refreshCart } = useCart();
  const [address, setAddress] = useState(initialAddress);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const subtotal = cart.subtotal || 0;
  const shipping = 49;
  const tax = Math.round(subtotal * 0.18 * 100) / 100;
  const total = subtotal + shipping + tax;

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const order = await orderApi.createOrder({
        shippingAddress: address,
        paymentMethod,
      });
      await refreshCart();
      navigate(`/orders/${order._id}`, { state: { success: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!cart.items?.length) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>Nothing to checkout</h2>
          <Button onClick={() => navigate('/products')}>Shop Now</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container checkout-page">
      <h1>Checkout</h1>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={handleSubmit} className="checkout-layout">
        <div className="checkout-form">
          <h3>Shipping Address</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input name="fullName" value={address.fullName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={address.phone} onChange={handleChange} required />
            </div>
            <div className="form-group full-width">
              <label>Address</label>
              <input name="address" value={address.address} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>City</label>
              <input name="city" value={address.city} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>State</label>
              <input name="state" value={address.state} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Postal Code</label>
              <input name="postalCode" value={address.postalCode} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Country</label>
              <input name="country" value={address.country} onChange={handleChange} required />
            </div>
          </div>

          <h3>Payment Method</h3>
          <div className="payment-options">
            {['cod', 'card', 'upi'].map((method) => (
              <label key={method} className="radio-label">
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                />
                {method.toUpperCase()}
              </label>
            ))}
          </div>
        </div>

        <aside className="checkout-summary">
          <h3>Order Summary</h3>
          {cart.items.map((item) => (
            <div key={item.product._id} className="summary-item">
              <span>{item.product.name} × {item.quantity}</span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{formatPrice(shipping)}</span>
          </div>
          <div className="summary-row">
            <span>Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Button type="submit" className="btn-block" disabled={loading}>
            {loading ? 'Placing Order...' : 'Place Order'}
          </Button>
        </aside>
      </form>
    </div>
  );
};
