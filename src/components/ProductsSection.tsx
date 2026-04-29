'use client';
import { products } from '@/data/products';
import { FiShoppingCart, FiHeart, FiRefreshCw, FiArrowRight } from 'react-icons/fi';

export default function ProductsSection() {
  return (
    <section className="products-section">
      <div className="container">
        <h2 className="section-title">#products</h2>
        <div className="products-grid">
          {products.map(p => (
            <div key={p.id} className="product-card">
              <div className="product-image-wrap">
                {p.badge && (
                  <span className={`product-badge ${p.badge.toLowerCase().replace('-', '-')}`}>
                    {p.badge === 'Sale' ? '%' : p.badge}
                  </span>
                )}
                <img src={p.image} alt={p.name} className="product-image" />
              </div>
              <div className="product-info">
                <div className="product-brand">{p.brand}</div>
                <div className="product-name">{p.name}</div>
                <div className="product-price">
                  <span className="current">${p.price.toFixed(2)}</span>
                  {p.oldPrice && <span className="old">${p.oldPrice.toFixed(2)}</span>}
                </div>
              </div>
              <div className="product-actions">
                <button className="add-to-cart">
                  <FiShoppingCart /> Add to Cart
                </button>
                <div className="product-icons">
                  <button className="product-icon"><FiHeart /></button>
                  <button className="product-icon"><FiRefreshCw /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="see-all-btn">
          See all products <FiArrowRight />
        </button>
      </div>
    </section>
  );
}
