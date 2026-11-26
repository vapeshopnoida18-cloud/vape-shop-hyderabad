"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

const slides = [
  {
    id: 1,
    desktopSrc: "/herobanners/banner1.png",
    mobileSrc: "/herobanners/mobilebanner1.png",
    alt: "VSH Vape Shop Hyderabad — Premium Disposable Vapes & Free Same-Day Delivery",
  },
  {
    id: 2,
    desktopSrc: "/herobanners/banner2.png",
    mobileSrc: "/herobanners/mobilebanner2.png",
    alt: "Buy Original Vapes, Pod Systems & E-Liquids in Hyderabad — 100% Authentic",
  },
  {
    id: 3,
    desktopSrc: "/herobanners/banner3.png",
    mobileSrc: "/herobanners/mobilebanner3.png",
    alt: "Top Vape Brands in Hyderabad — Elfbar, Lost Mary, IGET, Caliburn & Nasty",
  },
];

// Clone last slide at index 0 & first slide at last index for seamless 1-by-1 infinite loop
const trackSlides = [slides[slides.length - 1], ...slides, slides[0]];

export default function HeroSection() {
  const [trackIndex, setTrackIndex] = useState(1);
  const [enableTransition, setEnableTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [interactionKey, setInteractionKey] = useState(0);

  const isAnimatingRef = useRef(false);
  const touchStartX = useRef(null);
  const trackRef = useRef(null);

  const activeDot =
    trackIndex === 0
      ? slides.length - 1
      : trackIndex === trackSlides.length - 1
        ? 0
        : trackIndex - 1;

  const snapWithoutTransition = useCallback((targetIndex) => {
    setEnableTransition(false);
    setTrackIndex(targetIndex);
    // Double rAF guarantees browser paints the instant snap before re-enabling transition
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setEnableTransition(true);
        isAnimatingRef.current = false;
      });
    });
  }, []);

  const stepSlide = useCallback(
    (direction) => {
      if (isAnimatingRef.current) return;
      isAnimatingRef.current = true;
      setEnableTransition(true);
      setTrackIndex((prev) => {
        const next = prev + direction;
        if (next < 0) return 0;
        if (next > trackSlides.length - 1) return trackSlides.length - 1;
        return next;
      });
    },
    []
  );

  const handleNext = useCallback(() => {
    setInteractionKey((k) => k + 1);
    stepSlide(1);
  }, [stepSlide]);

  const handlePrev = useCallback(() => {
    setInteractionKey((k) => k + 1);
    stepSlide(-1);
  }, [stepSlide]);

  const handleDotClick = (dotIndex) => {
    if (isAnimatingRef.current) return;
    const target = dotIndex + 1;
    if (target === trackIndex) return;
    isAnimatingRef.current = true;
    setInteractionKey((k) => k + 1);
    setEnableTransition(true);
    setTrackIndex(target);
  };

  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;
    if (trackIndex === trackSlides.length - 1) {
      snapWithoutTransition(1);
    } else if (trackIndex === 0) {
      snapWithoutTransition(slides.length);
    } else {
      isAnimatingRef.current = false;
    }
  };

  // Fallback unlock if tab is backgrounded or prefers-reduced-motion skips transitionend
  useEffect(() => {
    if (!isAnimatingRef.current) return;
    const fallback = setTimeout(() => {
      if (trackIndex === trackSlides.length - 1) {
        snapWithoutTransition(1);
      } else if (trackIndex === 0) {
        snapWithoutTransition(slides.length);
      } else {
        isAnimatingRef.current = false;
      }
    }, 700);
    return () => clearTimeout(fallback);
  }, [trackIndex, snapWithoutTransition]);

  // Auto-play every 4.5s; resets timer on manual interaction and pauses on hover/touch
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      stepSlide(1);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, interactionKey, stepSlide]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) handleNext();
        else handlePrev();
      }
      touchStartX.current = null;
    }
    setIsPaused(false);
  };

  return (
    <section
      aria-label="VSH Vape Shop Hyderabad Featured Banners"
      className="vsh-hero-slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Semantic H1 for SEO */}
      <h1 className="vsh-hero-sr-only">
        Vape Shop Hyderabad – Buy Original Disposable Vapes, Pod Systems &amp;
        E-Liquids Online with Free Same-Day Delivery
      </h1>

      <div
        className="vsh-hero-viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label="Promotional Banners"
      >
        <div
          ref={trackRef}
          className="vsh-hero-track"
          style={{
            transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
            transition: enableTransition
              ? "transform 0.58s cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {trackSlides.map((slide, idx) => (
            <div
              key={`${slide.id}-${idx}`}
              className="vsh-hero-slide"
              aria-hidden={idx !== trackIndex}
            >
              <picture className="vsh-hero-picture">
                <source
                  media="(max-width: 767px)"
                  srcSet={slide.mobileSrc}
                />
                <img
                  src={slide.desktopSrc}
                  alt={slide.alt}
                  className="vsh-hero-img"
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </div>
          ))}
        </div>

        {/* Left Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous banner"
          className="vsh-hero-arrow vsh-hero-arrow-prev"
        >
          <MdChevronLeft aria-hidden="true" className="vsh-hero-arrow-icon" />
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next banner"
          className="vsh-hero-arrow vsh-hero-arrow-next"
        >
          <MdChevronRight aria-hidden="true" className="vsh-hero-arrow-icon" />
        </button>

        {/* Dot Indicators */}
        <div
          className="vsh-hero-dots"
          role="tablist"
          aria-label="Select banner slide"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeDot;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show banner ${idx + 1}`}
                onClick={() => handleDotClick(idx)}
                className={`vsh-hero-dot ${isActive ? "is-active" : ""}`}
              />
            );
          })}
        </div>
      </div>

      <style>{`
        .vsh-hero-sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        .vsh-hero-slider {
          position: relative;
          width: 100%;
          background-color: var(--color-white);
          overflow: hidden;
        }

        .vsh-hero-viewport {
          position: relative;
          width: 100%;
          overflow: hidden;
        }

        .vsh-hero-track {
          display: flex;
          width: 100%;
          will-change: transform;
        }

        .vsh-hero-slide {
          flex: 0 0 100%;
          width: 100%;
          min-width: 100%;
        }

        .vsh-hero-picture {
          display: block;
          width: 100%;
        }

        .vsh-hero-img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: cover;
          user-select: none;
          -webkit-user-drag: none;
        }

        .vsh-hero-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.92);
          color: var(--color-primary);
          border: 1.5px solid rgba(166, 113, 21, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.16);
          backdrop-filter: blur(6px);
          transition: transform 0.2s ease, background-color 0.2s ease,
            color 0.2s ease, border-color 0.2s ease;
        }

        .vsh-hero-arrow:hover {
          background: var(--color-primary);
          color: #f3c15a;
          border-color: var(--color-gold);
          transform: translateY(-50%) scale(1.06);
        }

        .vsh-hero-arrow-prev {
          left: 18px;
        }

        .vsh-hero-arrow-next {
          right: 18px;
        }

        .vsh-hero-arrow-icon {
          font-size: 1.65rem;
        }

        .vsh-hero-dots {
          position: absolute;
          bottom: 16px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(166, 113, 21, 0.35);
          backdrop-filter: blur(6px);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
        }

        .vsh-hero-dot {
          width: 9px;
          height: 9px;
          border-radius: var(--radius-full);
          background: rgba(169, 1, 2, 0.25);
          transition: width 0.3s ease, background-color 0.3s ease;
        }

        .vsh-hero-dot.is-active {
          width: 26px;
          background: linear-gradient(
            90deg,
            var(--color-primary) 0%,
            var(--color-gold) 100%
          );
        }

        .vsh-hero-bottom-line {
          height: 3px;
          width: 100%;
          background: linear-gradient(
            90deg,
            var(--color-primary) 0%,
            var(--color-gold) 50%,
            var(--color-primary) 100%
          );
        }

        @media (max-width: 1024px) {
          .vsh-hero-arrow {
            width: 38px;
            height: 38px;
          }
          .vsh-hero-arrow-icon {
            font-size: 1.45rem;
          }
          .vsh-hero-arrow-prev {
            left: 12px;
          }
          .vsh-hero-arrow-next {
            right: 12px;
          }
        }

        @media (max-width: 640px) {
          .vsh-hero-arrow {
            width: 34px;
            height: 34px;
          }
          .vsh-hero-arrow-icon {
            font-size: 1.3rem;
          }
          .vsh-hero-arrow-prev {
            left: 8px;
          }
          .vsh-hero-arrow-next {
            right: 8px;
          }
          .vsh-hero-dots {
            bottom: 10px;
            padding: 5px 10px;
            gap: 6px;
          }
          .vsh-hero-dot {
            width: 7px;
            height: 7px;
          }
          .vsh-hero-dot.is-active {
            width: 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .vsh-hero-track {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
