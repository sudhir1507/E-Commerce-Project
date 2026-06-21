import { formatPrice } from '../../utils/format.js';

export const CartItem = ({ item, onUpdate, onRemove }) => {
  const product = item.product;

  return (
    <div className="cart-item">
      <img src={product?.images?.[0]} alt={product?.name} />
      <div className="cart-item-info">
        <h4>{product?.name}</h4>
        <p>{formatPrice(item.price)} each</p>
        <div className="cart-item-actions">
          <div className="quantity-control">
            <button
              onClick={() => onUpdate(product._id, Math.max(1, item.quantity - 1))}
              disabled={item.quantity <= 1}
            >
              −
            </button>
            <span>{item.quantity}</span>
            <button onClick={() => onUpdate(product._id, item.quantity + 1)}>+</button>
          </div>
          <button className="btn-link danger" onClick={() => onRemove(product._id)}>
            Remove
          </button>
        </div>
      </div>
      <div className="cart-item-total">
        {formatPrice(item.price * item.quantity)}
      </div>
    </div>
  );
};
