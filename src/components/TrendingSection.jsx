import { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import "./TrendingSection.css";

const SPRING_TRANSITION = {
  type: "spring",
  stiffness: 100,
  damping: 16,
  mass: 0.75,
  restDelta: 0.005,
  duration: 0.3,
};

const blurChildVariants = {
  hidden: {
    opacity: 0,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: SPRING_TRANSITION,
  },
};

function ChevronLeftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function ImagePlaceholderIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-12 text-[#78716c]"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  );
}

function TrendingSection({ items = [] }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(() => items[0]?.id ?? null);
  const [settledId, setSettledId] = useState(() => items[0]?.id ?? null);
  const [imageErrorMap, setImageErrorMap] = useState({});

  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const scrollTimerRef = useRef(null);

  const foundIndex = items.findIndex((item) => item.id === activeId);
  const activeIndex = foundIndex >= 0 ? foundIndex : 0;

  const settledFoundIndex = items.findIndex((item) => item.id === settledId);
  const settledIndex = settledFoundIndex >= 0 ? settledFoundIndex : 0;

  const getSlideScrollLeft = (track, index) => {
    const slideEl = slideRefs.current[index];
    if (!slideEl || !track) return 0;
    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    return Math.max(0, slideEl.offsetLeft - padLeft);
  };

  // Keep scroll position aligned when the items prop changes
  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;

    const nextActiveIndex = items.findIndex((item) => item.id === activeId);
    const resolvedIndex = nextActiveIndex >= 0 ? nextActiveIndex : 0;
    const targetLeft = getSlideScrollLeft(track, resolvedIndex);

    if (Math.abs(track.scrollLeft - targetLeft) > 4) {
      track.scrollTo({ left: targetLeft, behavior: "auto" });
    }
    // Only re-sync when the items list itself changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  if (items.length === 0) {
    return null;
  }

  const hasMultipleItems = items.length > 1;
  const isFirstSlide = activeIndex === 0;
  const isLastSlide = activeIndex === items.length - 1;
  const settledDestination = items[settledIndex] || items[0];

  const scrollToSlideIndex = (targetIndex) => {
    if (targetIndex < 0 || targetIndex >= items.length) return;
    const targetItem = items[targetIndex];
    setActiveId(targetItem.id);

    const track = trackRef.current;
    if (track) {
      track.scrollTo({
        left: getSlideScrollLeft(track, targetIndex),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }

    if (prefersReducedMotion) {
      setSettledId(targetItem.id);
    }
  };

  const goToPrevious = () => {
    if (isFirstSlide) return;
    scrollToSlideIndex(activeIndex - 1);
  };

  const goToNext = () => {
    if (isLastSlide) return;
    scrollToSlideIndex(activeIndex + 1);
  };

  const goToSlide = (index) => {
    scrollToSlideIndex(index);
  };

  const handleScroll = () => {
    if (scrollTimerRef.current) {
      clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = setTimeout(() => {
      const track = trackRef.current;
      if (!track || items.length === 0) return;
      let nearestIndex = 0;
      let minDistance = Infinity;
      for (let i = 0; i < items.length; i += 1) {
        const dist = Math.abs(track.scrollLeft - getSlideScrollLeft(track, i));
        if (dist < minDistance) {
          minDistance = dist;
          nearestIndex = i;
        }
      }
      const nextItem = items[nearestIndex];
      if (nextItem) {
        setActiveId(nextItem.id);
        setSettledId(nextItem.id);
      }
    }, 120);
  };

  const handleKeyDown = (e) => {
    if (!hasMultipleItems) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrevious();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    }
  };

  const handleImageError = (id) => {
    setImageErrorMap((prev) =>
      prev[id] ? prev : { ...prev, [id]: "fallback" }
    );
  };

  const handleFallbackError = (id) => {
    setImageErrorMap((prev) =>
      prev[id] === "failed" ? prev : { ...prev, [id]: "failed" }
    );
  };

  const headerContainerVariants = {
    hidden: {},
    visible: {
      transition: prefersReducedMotion
        ? {}
        : {
            staggerChildren: 0.2,
            delayChildren: 0.2,
          },
    },
  };

  return (
    <section
      className="trending-section w-full overflow-x-clip bg-[#faf7f2] text-[#1c1917]"
      aria-labelledby="trending-title"
    >
      <div className="mx-auto w-full max-w-6xl px-8 py-12">
        <motion.header
          className="max-w-2xl"
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          variants={headerContainerVariants}
        >
          <motion.h2
            id="trending-title"
            className="text-4xl md:text-[2.4rem] font-semibold tracking-tight text-[#1c1917]"
            variants={prefersReducedMotion ? undefined : blurChildVariants}
          >
            Trending
          </motion.h2>
          <motion.p
            className="my-4 md:my-6 text-base md:text-lg text-[#57534e]"
            variants={prefersReducedMotion ? undefined : blurChildVariants}
          >
            Explore featured destinations across Myanmar, from mountain trails to
            lakeside villages.
          </motion.p>
        </motion.header>

        <motion.div
          className="mt-4"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.3 }}
          onKeyDown={handleKeyDown}
        >
          <div
            ref={trackRef}
            className={`trending-track ${
              prefersReducedMotion ? "trending-track-reduced" : ""
            }`}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Trending destinations"
            onScroll={handleScroll}
          >
            {items.map((item, index) => {
              const errorState = imageErrorMap[item.id];
              const imageCellContent =
                errorState === "failed" ? (
                  <div
                    className="size-full flex flex-col items-center justify-center gap-2 bg-[#f5f5f4] text-[#78716c] p-6"
                    role="img"
                    aria-label={item.imageAlt || `${item.title} placeholder`}
                  >
                    <ImagePlaceholderIcon />
                    <span className="text-sm font-medium text-[#57534e]">
                      {item.title}
                    </span>
                  </div>
                ) : errorState === "fallback" ? (
                  <img
                    src="/images/trending/fallback.jpg"
                    alt={item.imageAlt || item.title}
                    className="size-full object-cover object-center"
                    onError={() => handleFallbackError(item.id)}
                  />
                ) : (
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="size-full object-cover object-center"
                    onError={() => handleImageError(item.id)}
                  />
                );

              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  className="trending-slide"
                >
                  <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] items-center gap-8 md:gap-10">
                    <div className="min-w-0">
                      {index === 0 ? (
                        <motion.div
                          className="relative overflow-hidden rounded-xl shadow-xl aspect-video bg-[#f5f5f4]"
                          initial={
                            prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }
                          }
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { duration: 0.3, delay: 0 }
                          }
                        >
                          {imageCellContent}
                        </motion.div>
                      ) : (
                        <div className="relative overflow-hidden rounded-xl shadow-xl aspect-video bg-[#f5f5f4]">
                          {imageCellContent}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <span
                        className="block mb-4 text-xs md:text-sm font-medium text-[#b45309]"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(items.length).padStart(2, "0")}
                      </span>
                      <h3 className="text-3xl md:text-[2.4rem] font-semibold tracking-tight text-[#1c1917]">
                        {item.title}
                      </h3>
                      <p className="my-4 md:my-6 text-base md:text-lg text-[#57534e]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {hasMultipleItems && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={goToPrevious}
                  disabled={isFirstSlide}
                  aria-label="Previous destination"
                  className={`trending-nav-btn size-11 rounded-full bg-[#b45309] text-white inline-flex items-center justify-center transition-colors ${
                    isFirstSlide
                      ? "opacity-35 cursor-not-allowed"
                      : "hover:bg-[#92400e] cursor-pointer"
                  }`}
                >
                  <ChevronLeftIcon />
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  disabled={isLastSlide}
                  aria-label="Next destination"
                  className={`trending-nav-btn size-11 rounded-full bg-[#b45309] text-white inline-flex items-center justify-center transition-colors ${
                    isLastSlide
                      ? "opacity-35 cursor-not-allowed"
                      : "hover:bg-[#92400e] cursor-pointer"
                  }`}
                >
                  <ChevronRightIcon />
                </button>
              </div>

              <div
                className="flex items-center gap-1"
                aria-label="Choose destination"
              >
                {items.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="trending-indicator-btn min-h-6 min-w-6 inline-flex items-center justify-center cursor-pointer"
                      onClick={() => goToSlide(index)}
                      aria-label={`Go to slide ${index + 1} of ${items.length}`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span
                        className={`block h-2.5 rounded-full transition-all duration-200 ${
                          isActive
                            ? "w-7 bg-[#b45309]"
                            : "w-2.5 bg-[#d6d3d1] hover:bg-[#a8a29e]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="sr-only" aria-live="polite">
            Slide {settledIndex + 1} of {items.length}:{" "}
            {settledDestination.title}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default TrendingSection;
