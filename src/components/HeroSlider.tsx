'use client';
import { useState, useEffect } from 'react';
import { FiChevronRight, FiChevronLeft, FiPlay } from 'react-icons/fi';

const slides = [
  {
    badge: 'New',
    badgeText: 'Journal 3.2 is here!',
    title: 'Smart & Fit Complications',
    description: 'Journal 3.2 comes with an entirely new layout engine utilising the latest cutting edge features on the web today.',
    image: '/images/hero/watches.png',
  },
  {
    badge: 'Hot',
    badgeText: 'Summer Collection',
    title: 'Premium Audio Experience',
    description: 'Discover our latest collection of premium headphones and audio devices with crystal clear sound quality.',
    image: '/images/hero/headphones.png',
  },
  {
    badge: 'Sale',
    badgeText: 'Up to 70% Off',
    title: 'Gaming Essentials',
    description: 'Level up your gaming setup with our curated selection of controllers, consoles, and accessories.',
    image: '/images/hero/gaming.png',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>{slide.badge}</span>
            {slide.badgeText}
          </div>
          <h1>{slide.title}</h1>
          <p>{slide.description}</p>
          <div className="hero-actions">
            <button className="btn-primary">Shop Now</button>
            <button className="btn-learn"><FiPlay /> Learn more</button>
          </div>
          <div className="slider-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`slider-dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        </div>
        <div className="hero-image">
          <img src={slide.image} alt={slide.title} />
        </div>
      </div>
      <div className="slider-arrows">
        <button className="slider-arrow" onClick={() => setCurrent(p => (p + 1) % slides.length)}>
          <FiChevronRight />
        </button>
        <button className="slider-arrow" onClick={() => setCurrent(p => (p - 1 + slides.length) % slides.length)}>
          <FiChevronLeft />
        </button>
      </div>
    </section>
  );
}
