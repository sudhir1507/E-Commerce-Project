import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productApi } from '../api/productApi.js';
import { Loader } from '../components/common/Loader.jsx';
import { Button } from '../components/common/Button.jsx';
import { formatPrice } from '../utils/format.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export const ProductDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    productApi
      .getProduct(slug)
      .then(setProduct)
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product._id, quantity);
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <Loader />;
  if (!product) return <div className="container page-error">Product not found</div>;

  const discount =
    product.compareAtPrice &&
    Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100);

  return (
    <div className="container product-detail-page">
      <div className="product-detail">
        <div className="product-detail-image">
          <img src={product.images?.[0]} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <span className="product-category">{product.category?.name}</span>
          <h1>{product.name}</h1>
          <div className="product-rating">
            <span>★ {product.rating?.toFixed(1)}</span>
            <span>({product.numReviews} reviews)</span>
          </div>
          <div className="product-price lg">
            <strong>{formatPrice(product.price)}</strong>
            {product.compareAtPrice && (
              <>
                <span className="compare-price">{formatPrice(product.compareAtPrice)}</span>
                {discount > 0 && <span className="badge badge-sale">-{discount}%</span>}
              </>
            )}
          </div>
          <p className="product-description">{product.description}</p>
          <p className="stock-info">
            {product.stock > 0 ? (
              <span className="in-stock">{product.stock} in stock</span>
            ) : (
              <span className="out-of-stock">Out of stock</span>
            )}
          </p>
          {product.stock > 0 && (
            <div className="add-to-cart-row">
              <div className="quantity-control">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                >
                  +
                </button>
              </div>
              <Button onClick={handleAddToCart} disabled={adding}>
                {adding ? 'Adding...' : 'Add to Cart'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
