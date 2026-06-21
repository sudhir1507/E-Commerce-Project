import { useEffect, useState } from 'react';
import { homeApi } from '../api/homeApi.js';
import { HeroCarousel } from '../components/home/HeroCarousel.jsx';
import { CategoryGrid } from '../components/home/CategoryGrid.jsx';
import { ProductSection } from '../components/home/ProductSection.jsx';
import { Loader } from '../components/common/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useNavigate } from 'react-router-dom';

export const Home = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    homeApi
      .getHomeData()
      .then(setData)
      .catch(() => setError('Failed to load home page'))
      .finally(() => setLoading(false));
  }, []);

  const handleAddToCart = async (productId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      await addToCart(productId);
    } catch {
      // handled by UI
    }
  };

  if (loading) return <Loader text="Loading storefront..." />;
  if (error) return <div className="container page-error">{error}</div>;

  return (
    <div className="home-page">
      <HeroCarousel banners={data.banners} />

      <section className="stats-bar">
        <div className="container stats-grid">
          <div className="stat-card">
            <strong>{data.stats.productCount}+</strong>
            <span>Products</span>
          </div>
          <div className="stat-card">
            <strong>{data.stats.categoryCount}</strong>
            <span>Categories</span>
          </div>
          <div className="stat-card">
            <strong>Free</strong>
            <span>Shipping over ₹999</span>
          </div>
          <div className="stat-card">
            <strong>24/7</strong>
            <span>Customer Support</span>
          </div>
        </div>
      </section>

      <CategoryGrid categories={data.categories} />

      <ProductSection
        title="Featured Products"
        subtitle="Hand-picked favorites for you"
        products={data.featuredProducts}
        onAddToCart={handleAddToCart}
        viewAllLink="/products?featured=true"
      />

      <ProductSection
        title="New Arrivals"
        subtitle="Fresh picks just landed"
        products={data.newArrivals}
        onAddToCart={handleAddToCart}
        viewAllLink="/products?sort=newest"
      />

      <ProductSection
        title="Top Rated"
        subtitle="Loved by our customers"
        products={data.topRated}
        onAddToCart={handleAddToCart}
        viewAllLink="/products?sort=rating"
      />
    </div>
  );
};
