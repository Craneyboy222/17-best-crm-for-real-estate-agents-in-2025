import React, { useState } from 'react';

interface CarouselProps {
  items: React.ReactNode[];
}

const Carousel: React.FC<CarouselProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((currentIndex + 1) % items.length);
  const prev = () => setCurrentIndex((currentIndex - 1 + items.length) % items.length);

  return (
    <div className="carousel">
      <button onClick={prev} aria-label="Previous" className="carousel-button">‹</button>
      <div className="carousel-content">
        {items[currentIndex]}
      </div>
      <button onClick={next} aria-label="Next" className="carousel-button">›</button>
    </div>
  );
};

export default Carousel;