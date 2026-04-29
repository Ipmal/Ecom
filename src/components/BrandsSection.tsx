'use client';

export default function BrandsSection() {
  const brands = ['Samsung', 'Apple', 'Sony', 'LG', 'Bose', 'Canon', 'JBL', 'Dell', 'HP', 'Asus'];
  return (
    <section className="brands-section">
      <div className="container">
        <div className="brands-track">
          {brands.map(b => (
            <span key={b} className="brand-item">{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
