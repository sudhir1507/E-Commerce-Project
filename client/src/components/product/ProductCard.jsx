import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/format.js';

export const ProductCard = ({ product, onAddToCart }) => {
  const discount =
    product.compareAtPrice &&
    Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100);

  return (
    <article className="product-card">
      <Link to={`/products/${product.slug}`} className="product-card-image">
        <img src={product.images?.[0]} alt={product.name} loading="lazy" />
        {discount > 0 && <span className="badge badge-sale">-{discount}%</span>}
        {product.isFeatured && <span className="badge badge-featured">Featured</span>}
      </Link>
      <div className="product-card-body">
        <p className="product-category">{product.category?.name}</p>
        <Link to={`/products/${product.slug}`}>
          <h3>{product.name}</h3>
        </Link>
        <div className="product-rating">
          <span>★ {product.rating?.toFixed(1)}</span>
          <span>({product.numReviews})</span>
        </div>
        <div className="product-price">
          <strong>{formatPrice(product.price)}</strong>
          {product.compareAtPrice && (
            <span className="compare-price">{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>
        {onAddToCart && (
          <button
            className="btn btn-primary btn-sm btn-block"
            onClick={() => onAddToCart(product._id)}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        )}
      </div>
    </article>
  );
};
