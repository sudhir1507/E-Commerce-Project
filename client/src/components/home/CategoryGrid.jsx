import { Link } from 'react-router-dom';

export const CategoryGrid = ({ categories = [] }) => (
  <section className="section">
    <div className="container">
      <div className="section-header">
        <h2>Shop by Category</h2>
        <p>Explore our curated collections</p>
      </div>
      <div className="category-grid">
        {categories.map((cat) => (
          <Link
            key={cat._id}
            to={`/products?category=${cat._id}`}
            className="category-card"
          >
            <div className="category-icon">{cat.name.charAt(0)}</div>
            <h3>{cat.name}</h3>
            <p>{cat.description}</p>
          </Link>
        ))}
      </div>
    </div>
  </section>
);
