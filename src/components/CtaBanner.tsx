'use client';

export default function CtaBanner() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <span className="cta-label">Optional Label</span>
          <h2>Advanced Layout Engine</h2>
          <p>Journal 3.2 comes with an entirely new layout engine utilising the latest cutting edge features on the web today.</p>
          <button className="btn-white">Shop Now</button>
        </div>
        <div className="cta-image">
          <img src="/images/cta/cta-image.png" alt="Advanced Layout" />
        </div>
      </div>
    </section>
  );
}
