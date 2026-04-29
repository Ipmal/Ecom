'use client';

export default function Marquee() {
  const text = 'SUMMER SALE  %  UP TO 70% OFF  %  ';
  const repeated = text.repeat(8);
  return (
    <div className="marquee-wrap">
      <div className="marquee">
        <span>{repeated}</span>
        <span>{repeated}</span>
      </div>
    </div>
  );
}
