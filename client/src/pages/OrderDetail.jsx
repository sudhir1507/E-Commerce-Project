import { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { orderApi } from '../api/orderApi.js';
import { Loader } from '../components/common/Loader.jsx';
import { formatPrice, formatDate } from '../utils/format.js';

export const OrderDetail = () => {
  const { orderId } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderApi
      .getOrder(orderId)
      .then(setOrder)
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) return <Loader />;
  if (!order) return <div className="container page-error">Order not found</div>;

  return (
    <div className="container order-detail-page">
      {location.state?.success && (
        <div className="alert alert-success">
          Order placed successfully! Thank you for shopping with us.
        </div>
      )}

      <div className="order-detail-header">
        <div>
          <h1>Order {order.orderNumber}</h1>
          <p>Placed on {formatDate(order.createdAt)}</p>
        </div>
        <span className={`status-badge status-${order.status}`}>{order.status}</span>
      </div>

      <div className="order-detail-grid">
        <section className="order-items-section">
          <h3>Items</h3>
          {order.items.map((item) => (
            <div key={item._id} className="order-item-row">
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>Qty: {item.quantity}</p>
              </div>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
        </section>

        <aside className="order-info-aside">
          <div className="info-card">
            <h3>Shipping Address</h3>
            <p>{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.address}</p>
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
              {order.shippingAddress.postalCode}
            </p>
            <p>{order.shippingAddress.country}</p>
            <p>Phone: {order.shippingAddress.phone}</p>
          </div>

          <div className="info-card">
            <h3>Payment</h3>
            <p>Method: {order.paymentMethod.toUpperCase()}</p>
            <p>Status: {order.paymentStatus}</p>
          </div>

          <div className="info-card">
            <h3>Summary</h3>
            <div className="summary-row">
              <span>Items</span>
              <span>{formatPrice(order.itemsPrice)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{formatPrice(order.shippingPrice)}</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>{formatPrice(order.taxPrice)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatPrice(order.totalPrice)}</span>
            </div>
          </div>

          <Link to="/orders" className="btn btn-outline btn-block">Back to Orders</Link>
        </aside>
      </div>
    </div>
  );
};
