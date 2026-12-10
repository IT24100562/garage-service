import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const Gallery = () => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    { image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1400&q=80', label: 'Premium Wash' },
    { image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1400&q=80', label: 'Detailing' },
    { image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1400&q=80', label: 'Paint Care' },
    { image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=1400&q=80', label: 'Interior Care' },
    { image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1400&q=80', label: 'Body Work' },
    { image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1400&q=80', label: 'Engine Service' }
  ];

  const slideCount = slides.length;

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % slideCount);
  };

  const prevSlide = () => {
    setActiveIndex((current) => (current - 1 + slideCount) % slideCount);
  };

  useEffect(() => {
    if (isPaused) return undefined;
    const id = window.setInterval(nextSlide, 1500);
    return () => window.clearInterval(id);
  }, [isPaused, slideCount]);

  const slideMeta = useMemo(
    () =>
      slides.map((_, index) => {
        let offset = index - activeIndex;

        if (offset > slideCount / 2) offset -= slideCount;
        if (offset < -slideCount / 2) offset += slideCount;

        const abs = Math.abs(offset);
        const hidden = abs > 2;

        let translateX = 0;
        let translateY = 0;
        let scale = 1;
        let rotate = 0;
        let opacity = 1;
        let filter = 'none';

        if (abs === 1) {
          translateX = offset * 235;
          translateY = 0;
          scale = 0.86;
          rotate = offset < 0 ? -8 : 8;
          opacity = 0.88;
          filter = 'none';
        } else if (abs === 2) {
          translateX = offset * 390;
          translateY = 0;
          scale = 0.74;
          rotate = offset < 0 ? -13 : 13;
          opacity = 0.55;
          filter = 'none';
        }

        return {
          offset,
          hidden,
          style: {
            transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`,
            opacity,
            filter,
            zIndex: 30 - abs,
            pointerEvents: hidden ? 'none' : 'auto'
          }
        };
      }),
    [activeIndex, slideCount]
  );

  return (
    <main className="page-flow page-main">
      <div className="container">
        <div className="gallery-head">
          <h1 className="gallery-title">
            {t('gallery.title')}
          </h1>
        </div>

        <div
          className="gallery-coverflow"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-label="Gallery slider"
        >
          <button className="gallery-nav gallery-nav--left" onClick={prevSlide} aria-label="Previous slide">
            &lt;
          </button>

          <div className="gallery-stage">
            {slides.map((slide, index) => {
              const meta = slideMeta[index];
              return (
                <article
                  key={slide.image}
                  className={`gallery-slide ${meta.offset === 0 ? 'is-active' : ''} ${meta.hidden ? 'is-hidden' : ''}`}
                  style={meta.style}
                  onClick={() => setActiveIndex(index)}
                >
                  <img src={slide.image} alt={slide.label} className="gallery-slide-image" />
                  <span className="gallery-slide-label">{slide.label}</span>
                </article>
              );
            })}
          </div>

          <button className="gallery-nav gallery-nav--right" onClick={nextSlide} aria-label="Next slide">
            &gt;
          </button>
        </div>

        <div className="gallery-dots" aria-label="Slide indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`gallery-dot ${activeIndex === index ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Gallery;
