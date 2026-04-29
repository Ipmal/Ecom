'use client';
import { banners } from '@/data/products';

export default function BannersGrid() {
  return (
    <section className="banners-section">
      <div className="container">
        <h2 className="section-title">#newstore</h2>
        <div className="banners-grid">
          {banners.map(b => (
            <div key={b.id} className="banner-card">
              <div>
                <div className="banner-label">{b.label}</div>
                <div className="banner-title">{b.title}</div>
                <a href="#" className="banner-link">Shop now</a>
              </div>
              <img src={b.image} alt={b.title} className="banner-image" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
