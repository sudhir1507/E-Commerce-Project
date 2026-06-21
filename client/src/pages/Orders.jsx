import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderApi } from '../api/orderApi.js';
import { Loader } from '../components/common/Loader.jsx';
import { formatPrice, formatDate } from '../utils/format.js';

const statusColors = {
  pending: 'status-pending',
  processing: 'status-processing',
  shipped: 'status-shipped',
  delivered: 'status-delivered',
  cancelled: 'status-cancelled',
};

export const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderApi
      .getOrders()
      .then((data) => setOrders(data.orders))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="container orders-page">
      <h1>My Orders</h1>
      {!orders.length ? (
        <div className="empty-state">
          <p>You haven&apos;t placed any orders yet.</p>
          <Link to="/products" className="btn btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <Link key={order._id} to={`/orders/${order._id}`} className="order-card">
              <div className="order-card-header">
                <div>
                  <strong>{order.orderNumber}</strong>
                  <span>{formatDate(order.createdAt)}</span>
                </div>
                <span className={`status-badge ${statusColors[order.status]}`}>
                  {order.status}
                </span>
              </div>
              <div className="order-card-body">
                <span>{order.items.length} item(s)</span>
                <strong>{formatPrice(order.totalPrice)}</strong>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
