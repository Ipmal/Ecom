'use client';
import { categories } from '@/data/products';

export default function CategoriesSection() {
  return (
    <section className="categories-section">
      <div className="container">
        <h2 className="section-title">#categories</h2>
        <div className="categories-grid">
          {categories.map(cat => (
            <a key={cat.id} href={`/category/${cat.slug}`} className="category-card">
              <img src={cat.image} alt={cat.name} className="category-image" />
              <div className="category-info">
                <h3>{cat.name}</h3>
                <p>{cat.productCount} Product(s)</p>
                <span>Shop now</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
