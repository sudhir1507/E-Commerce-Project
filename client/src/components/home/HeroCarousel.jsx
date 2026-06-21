import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export const HeroCarousel = ({ banners = [] }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  if (!banners.length) return null;

  return (
    <section className="hero-carousel">
      {banners.map((banner, index) => (
        <div
          key={banner._id}
          className={`hero-slide ${index === active ? 'active' : ''}`}
          style={{ backgroundImage: `url(${banner.image})` }}
        >
          <div className="hero-overlay" />
          <div className="container hero-content">
            <span className="hero-tag">Limited Time</span>
            <h1>{banner.title}</h1>
            {banner.subtitle && <p>{banner.subtitle}</p>}
            {banner.link && (
              <Link to={banner.link} className="btn btn-primary btn-lg">
                {banner.ctaText || 'Shop Now'}
              </Link>
            )}
          </div>
        </div>
      ))}
      {banners.length > 1 && (
        <div className="hero-dots">
          {banners.map((_, index) => (
            <button
              key={index}
              className={index === active ? 'active' : ''}
              onClick={() => setActive(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
};
