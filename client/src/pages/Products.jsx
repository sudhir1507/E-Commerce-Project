import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { productApi } from '../api/productApi.js';
import { ProductCard } from '../components/product/ProductCard.jsx';
import { Loader } from '../components/common/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const filters = {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    featured: searchParams.get('featured') || '',
    sort: searchParams.get('sort') || 'newest',
    page: searchParams.get('page') || '1',
  };

  useEffect(() => {
    productApi.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    productApi
      .getProducts(filters)
      .then((data) => {
        setProducts(data.products);
        setPagination(data.pagination);
      })
      .finally(() => setLoading(false));
  }, [searchParams]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
  };

  const handleAddToCart = async (productId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    await addToCart(productId);
  };

  return (
    <div className="container products-page">
      <div className="page-header">
        <h1>All Products</h1>
        <p>Browse our complete catalog</p>
      </div>

      <div className="products-layout">
        <aside className="filters-sidebar">
          <h3>Filters</h3>
          <div className="form-group">
            <label>Search</label>
            <input
              type="search"
              placeholder="Search products..."
              defaultValue={filters.search}
              onKeyDown={(e) => {
                if (e.key === 'Enter') updateFilter('search', e.target.value);
              }}
            />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select
              value={filters.category}
              onChange={(e) => updateFilter('category', e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Sort By</label>
            <select
              value={filters.sort}
              onChange={(e) => updateFilter('sort', e.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={filters.featured === 'true'}
              onChange={(e) => updateFilter('featured', e.target.checked ? 'true' : '')}
            />
            Featured only
          </label>
        </aside>

        <div className="products-main">
          {loading ? (
            <Loader />
          ) : products.length === 0 ? (
            <p className="empty-state">No products found.</p>
          ) : (
            <>
              <div className="product-grid">
                {products.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
              {pagination.pages > 1 && (
                <div className="pagination">
                  <button
                    disabled={pagination.page <= 1}
                    onClick={() => updateFilter('page', String(pagination.page - 1))}
                  >
                    Previous
                  </button>
                  <span>Page {pagination.page} of {pagination.pages}</span>
                  <button
                    disabled={pagination.page >= pagination.pages}
                    onClick={() => updateFilter('page', String(pagination.page + 1))}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
