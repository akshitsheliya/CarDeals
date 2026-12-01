import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  LockOpen
} from 'lucide-react';
import { CARS_DATA } from '../data/carsData';
import { useCity } from '../context/CityContext';
import { useDeal } from '../context/DealContext';

const BANNER_INTERVAL_MS = 7500; // Slow, luxurious 7.5s auto-scroll

const BANNER_SLIDES = [
  {
    id: 'slide-punch-ev',
    carId: 'tata-punch-ev',
    image: '/banners/banner-ev-suv.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1800&q=85',
    advertiser: 'TATA.ev • FEATURED LAUNCH',
    badge: '★ 5-Star Bharat NCAP',
    title: 'The All-Electric Tata Punch EV',
    subtitle: 'Up to ₹65,000 Green Mobility Year-End Benefit · Immediate yard delivery in select metros.',
    highlights: ['421 km Certified Range', '10–80% in 56 mins', 'Zero Spam Quote'],
    ctaText: 'Decode Variants'
  },
  {
    id: 'slide-xuv700',
    carId: 'mahindra-xuv700',
    image: '/banners/banner-flagship-suv.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1800&q=85',
    advertiser: 'MAHINDRA SUV • FLAGSHIP',
    badge: 'Level-2 ADAS • 200 PS',
    title: 'Mahindra XUV700 AX7 Luxury',
    subtitle: '₹70,000 Corporate & Exchange Benefit · Twin 10.25" HD cockpit & Sony 3D immersive audio.',
    highlights: ['5 or 7 Seater', '5-Star Global NCAP', 'Instant Tax Breakup'],
    ctaText: 'Explore AX7 Trims'
  },
  {
    id: 'slide-creta',
    carId: 'hyundai-creta',
    image: '/banners/banner-urban-suv.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1800&q=85',
    advertiser: 'HYUNDAI MOTOR • BESTSELLER',
    badge: 'Panoramic Sunroof · ADAS',
    title: 'The New Hyundai Creta 2026',
    subtitle: 'Refined 1.5L Turbo GDi DCT with ventilated seats, dual-zone climate & 70+ connected features.',
    highlights: ['18.4 kmpl Turbo DCT', '19-Feature ADAS', 'Real Waiting Audit'],
    ctaText: 'Check On-Road Price'
  }
];

export default function HeroAdBanner() {
  const { cityConfig, calculateCarRange } = useCity();
  const { openDealModal } = useDeal();

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(prefersReducedMotion);
  const [isHovered, setIsHovered] = useState(false);
  const [imgErrors, setImgErrors] = useState({});
  const touchStartX = useRef(null);

  const totalSlides = BANNER_SLIDES.length;

  const goToSlide = useCallback(
    (index) => {
      setCurrentIndex(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const goNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const goPrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  // Slow auto-scroll timer (pauses on manual pause, hover, or hidden tab)
  useEffect(() => {
    if (isPaused || isHovered) return;

    const handleVisibility = () => {
      // Trigger re-evaluation on tab focus
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const timer = setInterval(() => {
      if (!document.hidden) {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
      }
    }, BANNER_INTERVAL_MS);

    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [isPaused, isHovered, totalSlides, currentIndex]);

  // Keyboard navigation when focused inside banner
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  // Touch swipe support
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  const isAutoPlaying = !isPaused && !isHovered;

  return (
    <section
      aria-label="Featured New Car Showcase Banner"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6"
    >
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full min-h-[410px] sm:min-h-[430px] lg:aspect-[1345/500] lg:max-h-[490px] rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-200 shadow-elevated focus:outline-none focus:ring-2 focus:ring-black/20 select-none group"
      >
        {/* ============================================================
            SLIDES STACK (Slow Crossfade + Ken Burns Motion)
        ============================================================ */}
        {BANNER_SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          const car = CARS_DATA.find((c) => c.id === slide.carId) || CARS_DATA[0];
          const vfmVariant = car.variants.find((v) => v.isVFM) || car.variants[0];
          const priceRange = calculateCarRange(car);
          const imgSrc = imgErrors[slide.id] ? slide.fallbackImage : slide.image;

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Full-Color Car Banner Visual */}
              <img
                key={isActive ? `${slide.id}-active` : slide.id}
                src={imgSrc}
                alt={slide.title}
                onError={() =>
                  setImgErrors((prev) => ({
                    ...prev,
                    [slide.id]: true
                  }))
                }
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`w-full h-full object-cover object-[72%_center] sm:object-center transition-transform ${
                  isActive && isAutoPlaying ? 'animate-ken-burns' : ''
                }`}
              />

              {/* Monochrome Editorial Scrim for Crisp Left Typography */}
              <div
                className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/95 via-black/60 to-black/20 sm:bg-gradient-to-r sm:from-black/90 sm:via-black/55 sm:to-transparent"
              />

              {/* Left Promotional Copy Overlay */}
              <div className="absolute inset-x-5 bottom-16 sm:inset-auto sm:left-8 lg:left-12 sm:top-1/2 sm:-translate-y-1/2 max-w-2xl z-20">
                {/* Advertiser Eyebrow + Spec Badge */}
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-300">
                    {slide.advertiser}
                  </span>
                  <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/15 backdrop-blur-md text-white border border-white/15">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>{slide.badge}</span>
                  </span>
                </div>

                {/* Headline */}
                <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.08] mb-2.5">
                  {slide.title}
                </h2>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-md mb-4 line-clamp-2 sm:line-clamp-none">
                  {slide.subtitle}
                </p>

                {/* Micro Highlights Concept Strip */}
                <div className="hidden sm:flex flex-wrap items-center gap-2 mb-5">
                  {slide.highlights.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/10 backdrop-blur-md text-zinc-100 border border-white/15"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Live City Price + Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                  <div className="pr-2 sm:pr-3 sm:border-r border-white/20 shrink-0">
                    <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold block">
                      On-Road {cityConfig.name.split(' ')[0]}
                    </span>
                    <span className="text-base sm:text-xl font-extrabold text-white tracking-tight">
                      {priceRange.minBreakdown.formattedTotal}
                      <span className="text-xs font-normal text-zinc-300"> onwards</span>
                    </span>
                  </div>

                  <Link
                    to={`/car/${car.id}`}
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex items-center space-x-2 px-4 sm:px-5 py-2.5 bg-white hover:bg-zinc-200 text-black rounded-xl text-xs sm:text-sm font-bold transition-all shadow-elevated active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <span>{slide.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => openDealModal(car, vfmVariant)}
                    className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-2.5 bg-black/55 hover:bg-black/80 text-white border border-white/25 backdrop-blur-md rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0"
                  >
                    <LockOpen className="w-3.5 h-3.5" />
                    <span>Lock Zero-Spam Deal</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* ============================================================
            TOP-LEFT CORNER: SPONSORED DISCLOSURE TAG
        ============================================================ */}
        <div className="absolute top-4 left-4 sm:top-6 sm:left-8 z-30 flex items-center space-x-2">
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-widest bg-black/55 backdrop-blur-md text-zinc-200 border border-white/15">
            <span>Sponsored</span>
            <span className="hidden sm:inline text-zinc-500">•</span>
            <span className="hidden sm:inline-flex items-center space-x-1 text-white">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified Offer</span>
            </span>
          </span>
        </div>

        {/* ============================================================
            TOP-RIGHT CORNER: SLIDING PILL DOTS + PAUSE/PLAY BUTTON
            (Matches user reference screenshot layout)
        ============================================================ */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 flex items-center space-x-3">
          {/* Sliding Pill Dots */}
          <div
            role="tablist"
            aria-label="Banner slide indicators"
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10"
          >
            {BANNER_SLIDES.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show banner ${idx + 1} of ${totalSlides}: ${slide.title}`}
                  onClick={() => goToSlide(idx)}
                  className={`relative h-2 rounded-full transition-all duration-300 overflow-hidden cursor-pointer ${
                    isActive
                      ? 'w-8 bg-white/35'
                      : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
                >
                  {isActive && (
                    <span
                      key={`${currentIndex}-${isAutoPlaying ? 'play' : 'pause'}`}
                      className={`absolute inset-0 bg-white rounded-full ${
                        isAutoPlaying ? 'animate-banner-progress' : 'w-full'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Circular Pause / Play Button */}
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Play banner slideshow' : 'Pause banner slideshow'}
            title={isPaused ? 'Play auto-scroll' : 'Pause auto-scroll'}
            className="w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/15 backdrop-blur-md flex items-center justify-center transition-all shadow-subtle cursor-pointer active:scale-95"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            ) : (
              <Pause className="w-3.5 h-3.5 fill-current" />
            )}
          </button>
        </div>

        {/* ============================================================
            BOTTOM-RIGHT CORNER: CLEAN PREV / NEXT ARROWS + COUNTER
        ============================================================ */}
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex items-center space-x-2">
          <span className="hidden sm:inline-block mr-1 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/10 text-[11px] font-mono font-semibold text-zinc-200 tracking-wider">
            0{currentIndex + 1} / 0{totalSlides}
          </span>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous banner"
            title="Previous banner"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-white text-white hover:text-black border border-white/20 backdrop-blur-md flex items-center justify-center transition-all shadow-subtle cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next banner"
            title="Next banner"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-white text-white hover:text-black border border-white/20 backdrop-blur-md flex items-center justify-center transition-all shadow-subtle cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
