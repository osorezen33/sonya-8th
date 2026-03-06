import React, { useState, useRef, useEffect } from 'react';
import './Slider.css';

// Динамически импортируем все изображения из src/assets
function importAll(r) {
  // include only files named photo_<number>.jpg
  return r.keys()
    .filter((key) => /photo_\d+\.jpg$/.test(key))
    .map(r);
}

let images = [];
try {
  images = importAll(require.context('../assets', false, /\.(png|jpe?g|svg)$/));
} catch (e) {
  images = [];
}

export default function Slider() {
  const [idx, setIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const inactivityTimer = useRef(null);
  const autoplayInterval = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const startX = useRef(0);
  const sliderRef = useRef(null);

  const count = images.length;

  // Автоперелистывание
  useEffect(() => {
    if (isPlaying && count > 1) {
      autoplayInterval.current = setInterval(() => {
        setIdx((i) => (i + 1) % count);
      }, 3000);
    }
    return () => clearInterval(autoplayInterval.current);
  }, [isPlaying, count]);

  useEffect(() => {
    return () => {
      clearTimeout(inactivityTimer.current);
      clearInterval(autoplayInterval.current);
    };
  }, []);

  const userActivity = () => {
    setIsPlaying(false);
    clearTimeout(inactivityTimer.current);
    clearInterval(autoplayInterval.current);
    inactivityTimer.current = setTimeout(() => {
      setIsPlaying(true);
    }, 3000);
  };

  const handlePointerDown = (clientX, e) => {
    // Старт drag только при нажатии по слайду
    if (!e.target.closest('.slide')) return;
    userActivity();
    setIsDragging(true);
    startX.current = clientX;
    // захват указателя на контейнере для корректного движения
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
  };

  const handlePointerMove = (clientX) => {
    if (!isDragging) return;
    const delta = clientX - startX.current;
    setDragOffset(delta);
  };

  const handlePointerUp = (clientX, e) => {
    if (!isDragging) return;
    const delta = clientX - startX.current;
    setIsDragging(false);
    setDragOffset(0);
    const threshold = Math.max(50, Math.round((sliderRef.current?.offsetWidth || 300) * 0.15));
    if (Math.abs(delta) > threshold) {
      if (delta < 0) setIdx((i) => (i + 1) % count);
      else setIdx((i) => (i - 1 + count) % count);
    }
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (err) {}
  };

  if (count === 0) {
    return (
      <div className="slider placeholder">
        <p>Добавьте фотографии в папку <strong>src/assets</strong>, чтобы увидеть слайдер.</p>
      </div>
    );
  }

  return (
    <div
      className="slider"
      ref={sliderRef}
      onPointerDown={(e) => handlePointerDown(e.clientX, e)}
      onPointerMove={(e) => handlePointerMove(e.clientX)}
      onPointerUp={(e) => handlePointerUp(e.clientX, e)}
      onPointerCancel={(e) => handlePointerUp(e.clientX, e)}
    >
      <div
        className="slides"
        style={{
          transform: `translateX(calc(-${idx * 100}% + ${dragOffset}px))`,
          transition: isDragging ? 'none' : 'transform 0.4s ease',
        }}
      >
        {images.map((src, i) => (
          <div className="slide" key={i}>
            <img src={src.default || src} alt={`slide-${i}`} draggable={false} loading="lazy" />
          </div>
        ))}
      </div>

      <div className="dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === idx ? 'active' : ''}`}
            onClick={() => { setIdx(i); userActivity(); }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
