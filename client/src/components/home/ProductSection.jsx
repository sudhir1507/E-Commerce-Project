import { Link } from 'react-router-dom';
import { ProductCard } from '../product/ProductCard.jsx';

export const ProductSection = ({ title, subtitle, products = [], onAddToCart, viewAllLink }) => (
  <section className="section">
    <div className="container">
      <div className="section-header row">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {viewAllLink && (
          <Link to={viewAllLink} className="view-all-link">View All →</Link>
        )}
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  </section>
);
