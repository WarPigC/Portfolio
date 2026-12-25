import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';

const AUTO_INTERVAL_MS = 5000;
const COOLDOWN_MS = 10000;
const SWIPE_THRESHOLD_PX = 40;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export default function ProjectSlider({ projectTitle, images, isExpanded }) {
  const count = images.length;
  const hasMultiple = count > 1;
  const reducedMotion = usePrefersReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(reducedMotion);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isCooldown, setIsCooldown] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );

  const rootRef = useRef(null);
  const cooldownRef = useRef(null);
  const pointerStartRef = useRef(null);
  const didSwipeRef = useRef(false);
  const lightboxCloseBtnRef = useRef(null);

  // Respect reduced motion preference changes immediately
  useEffect(() => {
    if (reducedMotion) {
      setIsUserPaused(true);
    }
  }, [reducedMotion]);

  // Pause autoplay when tab/page is hidden
  useEffect(() => {
    const onVisChange = () => {
      setIsPageVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  // Only autoplay when slider is inside viewport
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (cooldownRef.current) clearTimeout(cooldownRef.current);
    };
  }, []);

  const triggerCooldown = useCallback(() => {
    if (!hasMultiple) return;
    setIsCooldown(true);
    if (cooldownRef.current) clearTimeout(cooldownRef.current);
    cooldownRef.current = setTimeout(() => {
      setIsCooldown(false);
    }, COOLDOWN_MS);
  }, [hasMultiple]);

  const goTo = useCallback(
    (nextIdx) => {
      if (!hasMultiple) return;
      const wrapped = ((nextIdx % count) + count) % count;
      setActiveIndex(wrapped);
      triggerCooldown();
    },
    [count, hasMultiple, triggerCooldown]
  );

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
    triggerCooldown();
  }, [triggerCooldown]);

  // Lock body scroll & handle Escape/Arrow keys when lightbox is open
  useEffect(() => {
    if (!isLightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lightboxCloseBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (hasMultiple && e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(activeIndex - 1);
      } else if (hasMultiple && e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(activeIndex + 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isLightboxOpen, hasMultiple, activeIndex, goTo, closeLightbox]);

  const isAutoplaying =
    hasMultiple &&
    isExpanded &&
    isInView &&
    isPageVisible &&
    !isLightboxOpen &&
    !reducedMotion &&
    !isUserPaused &&
    !isHovered &&
    !isFocusWithin &&
    !isCooldown;

  useEffect(() => {
    if (!isAutoplaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isAutoplaying, count]);

  const handleKeyDown = (e) => {
    if (!hasMultiple || isLightboxOpen) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  const handlePointerDown = (e) => {
    didSwipeRef.current = false;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    pointerStartRef.current = null;
    if (hasMultiple && Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true;
      goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const handleSlideClick = () => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    setIsLightboxOpen(true);
  };

  const currentImage = images[activeIndex];
  const currentCaption = currentImage?.caption;

  return (
    <div
      ref={rootRef}
      className={`pl-slider ${reducedMotion ? 'is-reduced-motion' : ''}`}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${projectTitle} screenshots`}
      tabIndex={hasMultiple ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocusWithin(false);
        }
      }}
    >
      <div
        className="pl-slider-viewport"
        aria-live={isAutoplaying ? 'off' : 'polite'}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartRef.current = null;
        }}
      >
        <div
          className="pl-slider-track"
          style={
            reducedMotion
              ? undefined
              : { transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }
          }
        >
          {images.map((img, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={img.src}
                className={`pl-slide ${isActive ? 'is-active' : ''}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${count}`}
                aria-hidden={!isActive}
              >
                <button
                  type="button"
                  className="pl-slide-zoom-btn"
                  onClick={handleSlideClick}
                  aria-label={`Expand ${img.caption || `${projectTitle} screenshot ${idx + 1}`}`}
                  tabIndex={isExpanded && isActive ? 0 : -1}
                >
                  <img
                    src={img.src}
                    alt={img.alt || ''}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {currentCaption && (
        <p className="pl-slider-caption">{currentCaption}</p>
      )}

      {hasMultiple && (
        <div className="pl-slider-controls">
          <div className="pl-slider-nav-btns">
            <button
              type="button"
              className="pl-slider-btn"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous slide"
              tabIndex={isExpanded ? 0 : -1}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="pl-slider-btn"
              aria-pressed={isUserPaused}
              aria-label={isUserPaused ? 'Play slideshow' : 'Pause slideshow'}
              onClick={() => setIsUserPaused((v) => !v)}
              tabIndex={isExpanded ? 0 : -1}
            >
              {isUserPaused ? (
                <Play size={14} aria-hidden="true" />
              ) : (
                <Pause size={14} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className="pl-slider-btn"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next slide"
              tabIndex={isExpanded ? 0 : -1}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="pl-slider-dots" role="group" aria-label="Slide navigation">
            {images.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`pl-slider-dot-btn ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={`Go to slide ${idx + 1} of ${count}`}
                  onClick={() => goTo(idx)}
                  tabIndex={isExpanded ? 0 : -1}
                >
                  <span className="pl-slider-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {isLightboxOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`pl-lightbox-backdrop ${reducedMotion ? 'is-reduced-motion' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} screenshot viewer`}
            onClick={closeLightbox}
          >
            <div
              className="pl-lightbox-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={lightboxCloseBtnRef}
                type="button"
                className="pl-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close expanded image"
              >
                <X size={20} aria-hidden="true" />
              </button>

              <div className="pl-lightbox-stage">
                <img
                  src={currentImage.src}
                  alt={currentImage.alt || ''}
                  className="pl-lightbox-img"
                />
              </div>

              <div className="pl-lightbox-footer">
                <div className="pl-lightbox-meta">
                  {currentCaption && (
                    <span className="pl-lightbox-caption">{currentCaption}</span>
                  )}
                  <span className="pl-lightbox-counter">
                    {activeIndex + 1} / {count}
                  </span>
                </div>

                {hasMultiple && (
                  <div className="pl-lightbox-nav">
                    <button
                      type="button"
                      className="pl-slider-btn"
                      onClick={() => goTo(activeIndex - 1)}
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="pl-slider-btn"
                      onClick={() => goTo(activeIndex + 1)}
                      aria-label="Next slide"
                    >
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
