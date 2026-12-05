import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES, getSafeUrl } from '../data/content';

export const HeroCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (HERO_SLIDES.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev >= HERO_SLIDES.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  if (HERO_SLIDES.length === 0) {
    return null;
  }

  const safeCurrent = current >= HERO_SLIDES.length ? 0 : current;

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev >= HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full overflow-hidden bg-black shadow-lg">
      <div className="relative h-[340px] sm:h-[480px] md:h-[580px] lg:h-[660px] w-full">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === safeCurrent;
          const primaryLink = getSafeUrl(slide.buttonUrl);
          const secondaryLink = getSafeUrl(slide.secondaryButtonUrl);

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Responsive Desktop / Optional Mobile Banner Image */}
              <picture className="w-full h-full block">
                {slide.mobileImage && (
                  <source media="(max-width: 639px)" srcSet={slide.mobileImage} />
                )}
                <img
                  src={slide.image}
                  alt={slide.title || 'Juplu Banner'}
                  onError={(e) => {
                    if (slide.fallback) {
                      (e.target as HTMLImageElement).src = slide.fallback;
                    }
                  }}
                  className="w-full h-full object-cover object-center"
                />
              </picture>

              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30 flex items-end md:items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-14 md:pb-0">
                  <div className="max-w-2xl text-white space-y-3 sm:space-y-4">
                    {slide.badge && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-juplu-cyan/90 text-white text-xs sm:text-sm font-bold uppercase tracking-wider backdrop-blur-sm">
                        <Sparkles className="w-4 h-4 text-amber-300" />
                        {slide.badge}
                      </div>
                    )}
                    {slide.title && (
                      <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight drop-shadow-md">
                        {slide.title}
                      </h1>
                    )}
                    {slide.subtitle && (
                      <p className="text-sm sm:text-lg md:text-xl text-gray-200 font-medium drop-shadow">
                        {slide.subtitle}
                      </p>
                    )}

                    {(primaryLink || secondaryLink) && (
                      <div className="pt-2 sm:pt-4 flex flex-wrap gap-3">
                        {primaryLink && slide.buttonText && (
                          primaryLink.isInternal ? (
                            <Link
                              to={primaryLink.href}
                              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-juplu-cyan hover:bg-sky-500 text-white font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all hover:scale-105"
                            >
                              {slide.buttonText}
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          ) : (
                            <a
                              href={primaryLink.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-juplu-cyan hover:bg-sky-500 text-white font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all hover:scale-105"
                            >
                              {slide.buttonText}
                              <ArrowRight className="w-4 h-4" />
                            </a>
                          )
                        )}

                        {secondaryLink && slide.secondaryButtonText && (
                          secondaryLink.isInternal ? (
                            <Link
                              to={secondaryLink.href}
                              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold text-sm sm:text-base tracking-wide border border-white/40 shadow-lg transition-all"
                            >
                              {slide.secondaryButtonText}
                            </Link>
                          ) : (
                            <a
                              href={secondaryLink.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold text-sm sm:text-base tracking-wide border border-white/40 shadow-lg transition-all"
                            >
                              {slide.secondaryButtonText}
                            </a>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Controls */}
      {HERO_SLIDES.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm transition-all focus:outline-none"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm transition-all focus:outline-none"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center space-x-2">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setCurrent(index)}
                className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none ${
                  index === safeCurrent ? 'w-8 bg-juplu-cyan' : 'w-2.5 bg-white/50 hover:bg-white'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
