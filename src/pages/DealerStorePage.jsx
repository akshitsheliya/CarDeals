import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  CheckCircle2,
  Phone,
  Copy,
  Check,
  Navigation,
  Car,
  Wrench,
  CreditCard,
  ShieldCheck,
  RefreshCw,
  Tag,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Compass,
  Store
} from 'lucide-react';
import { useCity } from '../context/CityContext';
import {
  findDealerByParams,
  getBrandRoster,
  getShowroomOpenState,
  SHOWROOM_HOURS,
  formatClockMinutes
} from '../data/dealersData';
import CarCard from '../components/CarCard';
import DealerEnquiryModal from '../components/DealerEnquiryModal';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function DealerStorePage() {
  const { brandSlug, city, dealerId } = useParams();
  const [searchParams] = useSearchParams();
  const channel = searchParams.get('ch') || '';
  const { cityConfig } = useCity();

  const decodedCity = decodeURIComponent(city || cityConfig.name.split(' ')[0]);
  const dealer = useMemo(
    () => findDealerByParams({ brandSlug, city: decodedCity, dealerId, channel }),
    [brandSlug, decodedCity, dealerId, channel]
  );

  // Banner slider state
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Copy address state & interactive map toggle
  const [copied, setCopied] = useState(false);
  const [showLiveMap, setShowLiveMap] = useState(false);

  // Enquiry modal state
  const [enquiryState, setEnquiryState] = useState({
    isOpen: false,
    kind: 'price',
    car: null
  });

  // Reset map & slide when navigating between dealers
  useEffect(() => {
    setSlideIndex(0);
    setShowLiveMap(false);
  }, [brandSlug, decodedCity, dealerId, channel]);

  // Build slides for the showroom hero banner (showroom photos + featured car studio slides)
  const slides = useMemo(() => {
    if (!dealer) return [];
    const list = [];
    dealer.photos.forEach((p, idx) => {
      list.push({
        id: `photo-${idx}`,
        type: 'photo',
        src: p.src,
        kicker: `Authorised ${dealer.brand.name}${dealer.channel ? ` ${dealer.channel}` : ''} Showroom`,
        title: dealer.name,
        subtitle: `${p.label} · ${dealer.area}, ${dealer.city}`
      });
    });
    if (dealer.cars.length > 0) {
      dealer.cars.slice(0, 2).forEach((car) => {
        list.push({
          id: `car-${car.id}`,
          type: 'car',
          src: car.image,
          kicker: `Available at ${dealer.name}`,
          title: car.name,
          subtitle: car.currentDiscount && car.discountAmount > 0
            ? `${car.currentDiscount} · ${car.waitingPeriod}`
            : `${car.exShowroomPrice.display} · ${car.waitingPeriod}`
        });
      });
    }
    if (list.length === 0) {
      list.push({
        id: 'default-showroom',
        type: 'brand',
        src: dealer.brand.logo,
        kicker: `Authorised ${dealer.brand.name} Dealership`,
        title: dealer.name,
        subtitle: `Sales, Test Drives & Customer Support in ${dealer.area}, ${dealer.city}`
      });
    }
    return list;
  }, [dealer]);

  // Slow auto-rotate showroom banner
  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const t = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(t);
  }, [isPaused, slides.length]);

  if (!dealer) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <Store className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Showroom Not Found</h1>
        <p className="text-sm text-slate-500 mb-6">
          We couldn't find that authorised dealer storefront. Browse all verified showrooms in your city.
        </p>
        <Link
          to="/dealers"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors"
        >
          <span>Browse Authorised Dealers</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const openState = getShowroomOpenState();
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon = 0
  const addressFull = `${dealer.name}, ${dealer.area}, ${dealer.city}`;
  const brandLabel = `${dealer.brand.name}${dealer.channel ? ` ${dealer.channel}` : ''}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(addressFull);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Services grid (3x2)
  const servicesList = [
    {
      key: 'Sales',
      title: 'New Car Sales',
      desc: 'Book & take delivery with transparent on-road breakup',
      icon: Car,
      available: dealer.services.includes('Sales'),
      kind: 'price'
    },
    {
      key: 'Test drive',
      title: 'Test Drives',
      desc: 'Schedule at showroom or doorstep in ' + dealer.city,
      icon: Compass,
      available: dealer.services.includes('Test drive'),
      kind: 'testdrive'
    },
    {
      key: 'Service',
      title: 'Service & Repairs',
      desc: 'Genuine OEM parts & certified workshop technicians',
      icon: Wrench,
      available: dealer.services.includes('Service'),
      kind: 'service'
    },
    {
      key: 'Finance',
      title: 'Car Loans & EMI',
      desc: 'Partner bank approvals with competitive ROI',
      icon: CreditCard,
      available: true,
      kind: 'price'
    },
    {
      key: 'Insurance',
      title: 'Zero-Dep Insurance',
      desc: 'Comprehensive cover ready on delivery day',
      icon: ShieldCheck,
      available: true,
      kind: 'insurance'
    },
    {
      key: 'Exchange',
      title: 'Old Car Exchange',
      desc: 'Get instant valuation & loyalty exchange bonus',
      icon: RefreshCw,
      available: true,
      kind: 'exchange'
    }
  ];

  const availableServiceCount = servicesList.filter((s) => s.available).length;
  const offersCars = dealer.cars.filter((c) => c.discountAmount > 0);
  const otherDealers = getBrandRoster(dealer.brandSlug, dealer.channel, dealer.city).filter(
    (x) => x.id !== dealer.id
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-28">
      
      {/* 1. BREADCRUMB BAR (Scrollable, non-sticky) */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-xs font-medium text-slate-500">
          <div className="flex items-center space-x-2 truncate">
            <Link to="/" className="hover:text-slate-900">Home</Link>
            <span>/</span>
            <Link to="/dealers" className="hover:text-slate-900">Dealers</Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold truncate">{dealer.name}</span>
          </div>
          <Link to="/dealers" className="text-slate-600 hover:text-slate-900 font-semibold shrink-0 ml-3">
            ← All {dealer.city} Dealers
          </Link>
        </div>
      </div>

      {/* 2. SHOWROOM HERO BANNER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
        <div className="relative w-full h-[290px] sm:h-[360px] lg:h-[400px] rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 shadow-md">
          {slides.map((s, idx) => {
            const active = idx === slideIndex;
            return (
              <div
                key={s.id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {s.type === 'photo' ? (
                  <img src={s.src} alt={s.title} className="w-full h-full object-cover" />
                ) : s.type === 'car' ? (
                  <div className="w-full h-full bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 flex items-center justify-end pr-8 sm:pr-20">
                    <img
                      src={s.src}
                      alt={s.title}
                      className="max-h-[75%] max-w-[60%] object-contain drop-shadow-2xl"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-end pr-16">
                    <img src={s.src} alt={s.title} className="w-32 h-32 object-contain bg-white rounded-3xl p-4 opacity-90" />
                  </div>
                )}

                {/* Editorial Dark Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent sm:bg-gradient-to-r sm:from-slate-950/90 sm:via-slate-950/50 sm:to-transparent" />

                <div className="absolute left-6 sm:left-10 bottom-8 sm:bottom-12 max-w-xl z-20 pr-6">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-1.5">
                    {s.kicker}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    {s.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                    {s.subtitle}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Top-Right Dots + Pause/Play */}
          {slides.length > 1 && (
            <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 flex items-center space-x-2.5">
              <div className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIndex ? 'w-7 bg-white' : 'w-2 bg-white/45 hover:bg-white/80'
                    }`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setIsPaused(!isPaused)}
                className="w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/15 backdrop-blur-md flex items-center justify-center"
                aria-label={isPaused ? 'Play banner' : 'Pause banner'}
              >
                {isPaused ? <Play className="w-3.5 h-3.5 fill-current ml-0.5" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
              </button>
            </div>
          )}

          {/* Bottom-Right Arrows */}
          {slides.length > 1 && (
            <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                className="w-9 h-9 rounded-full bg-black/55 hover:bg-white text-white hover:text-slate-900 border border-white/20 backdrop-blur-md flex items-center justify-center transition-all"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIndex((prev) => (prev + 1) % slides.length)}
                className="w-9 h-9 rounded-full bg-black/55 hover:bg-white text-white hover:text-slate-900 border border-white/20 backdrop-blur-md flex items-center justify-center transition-all"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* 3. DEALER PROFILE CARD */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-7 shadow-sm mt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200/80 p-2 flex items-center justify-center shrink-0">
              <img src={dealer.brand.logo} alt={dealer.brand.name} className="max-w-full max-h-full object-contain" />
            </div>
            <div>
              <span className="inline-flex items-center space-x-1 text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200/70 px-2.5 py-0.5 rounded-full mb-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Authorised {brandLabel} Dealer</span>
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {dealer.name}
              </h1>
              <p className="text-sm text-slate-500 flex items-center space-x-1.5 mt-1">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>{dealer.area}, {dealer.city}</span>
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 py-3 px-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="text-[11px] font-medium text-slate-500 block">Today</span>
              <span className={`text-sm font-bold ${openState.open ? 'text-emerald-700' : 'text-amber-700'}`}>
                {openState.shortText}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-medium text-slate-500 block">Cars on Sale</span>
              <span className="text-sm font-bold text-slate-900">{dealer.cars.length} Models</span>
            </div>
            <div>
              <span className="text-[11px] font-medium text-slate-500 block">Services</span>
              <span className="text-sm font-bold text-slate-900">{availableServiceCount} Available</span>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setEnquiryState({ isOpen: true, kind: 'price', car: null })}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-all shadow-sm"
            >
              Get Best Price
            </button>
            <button
              type="button"
              onClick={() => setEnquiryState({ isOpen: true, kind: 'testdrive', car: null })}
              className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-xl text-sm font-semibold transition-all"
            >
              Book Test Drive
            </button>
          </div>
        </div>

        {/* 4. VISIT DETAILS + PRIVACY-FRIENDLY MAP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          {/* Left: Address, Callback & 7-Day Hours */}
          <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Showroom Details</span>
                <h2 className="text-xl font-bold text-slate-900">Visit {dealer.name}</h2>
              </div>
              <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold border self-start sm:self-auto ${
                openState.open
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                  : 'bg-amber-50 text-amber-700 border-amber-200/80'
              }`}>
                <Clock className="w-3.5 h-3.5" />
                <span>{openState.text}</span>
              </span>
            </div>

            {/* Address Row */}
            <div className="flex items-start space-x-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-slate-700" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Address</p>
                <p className="text-sm font-semibold text-slate-900 mt-0.5">{addressFull}</p>
                <div className="flex flex-wrap gap-2 mt-2.5">
                  <a
                    href={dealer.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Address Copied' : 'Copy Address'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Row */}
            <div className="flex items-start space-x-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                <Phone className="w-4 h-4 text-slate-700" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Contact Advisor</p>
                <p className="text-sm text-slate-600 mt-0.5">Talk directly to a {brandLabel} sales advisor</p>
                <button
                  type="button"
                  onClick={() => setEnquiryState({ isOpen: true, kind: 'callback', car: null })}
                  className="mt-2.5 inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Request a Callback</span>
                </button>
              </div>
            </div>

            {/* 7-Day Opening Hours Grid */}
            <div className="flex items-start space-x-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                <Clock className="w-4 h-4 text-slate-700" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Opening Hours</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                  {DAYS.map((day, idx) => {
                    const [openM, closeM] = idx === 6 ? SHOWROOM_HOURS.sun : SHOWROOM_HOURS.week;
                    const isToday = idx === todayIdx;
                    return (
                      <div
                        key={day}
                        className={`p-2 rounded-xl border text-center ${
                          isToday
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200/70'
                        }`}
                      >
                        <p className="text-xs font-bold">{day}</p>
                        <p className={`text-[10px] mt-0.5 ${isToday ? 'text-slate-300' : 'text-slate-500'}`}>
                          {formatClockMinutes(openM)}
                        </p>
                        <p className={`text-[10px] ${isToday ? 'text-slate-300' : 'text-slate-500'}`}>
                          {formatClockMinutes(closeM)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Map Card */}
          <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm flex flex-col min-h-[340px]">
            {showLiveMap ? (
              <div className="relative flex-1 flex flex-col">
                <iframe
                  title={`Map: ${addressFull}`}
                  src={dealer.mapEmbedUrl}
                  className="w-full flex-1 min-h-[300px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">{dealer.area}, {dealer.city}</span>
                  <a
                    href={dealer.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-sky-700 hover:underline flex items-center space-x-1"
                  >
                    <span>Open in Google Maps</span>
                    <Navigation className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="relative flex-1 bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
                {/* Clean stylized map backdrop */}
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-3">
                  <img src={dealer.brand.logo} alt={dealer.brand.name} className="w-9 h-9 object-contain" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{dealer.area}, {dealer.city}</h3>
                <p className="text-xs text-slate-500 max-w-xs mt-1 mb-5">
                  Load the interactive Google Map on demand to view exact showroom navigation and landmarks.
                </p>
                <div className="flex items-center space-x-2.5">
                  <button
                    type="button"
                    onClick={() => setShowLiveMap(true)}
                    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-all shadow-sm"
                  >
                    Show Interactive Map
                  </button>
                  <a
                    href={dealer.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-xl text-xs font-semibold transition-all"
                  >
                    Open Maps App
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 5. SERVICES AT THIS SHOWROOM (3x2 Interactive Grid) */}
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Services at this Showroom
            </h2>
            <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
              {availableServiceCount} of {servicesList.length} available
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesList.map((svc) => {
              const Icon = svc.icon;
              return (
                <button
                  key={svc.key}
                  type="button"
                  disabled={!svc.available}
                  onClick={() => setEnquiryState({ isOpen: true, kind: svc.kind, car: null })}
                  className={`p-4 rounded-2xl border text-left flex items-center space-x-3.5 transition-all ${
                    svc.available
                      ? 'bg-white border-slate-200/80 hover:border-slate-400 hover:shadow-md cursor-pointer group'
                      : 'bg-slate-100/70 border-slate-200/50 opacity-55 cursor-not-allowed'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    svc.available ? 'bg-slate-100 text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-colors' : 'bg-slate-200 text-slate-500'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900">{svc.title}</p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {svc.available ? svc.desc : 'Not available at this branch'}
                    </p>
                  </div>
                  {svc.available && (
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* 6. DEALER OFFERS & CARS ON SALE HERE */}
        <section className="mt-12">
          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Cars & Offers at {dealer.name}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {dealer.cars.length > 0
                ? `${dealer.cars.length} ${brandLabel} model${dealer.cars.length === 1 ? '' : 's'} available with on-road pricing in ${dealer.city}.`
                : `Contact ${dealer.name} for the latest ${brandLabel} model availability in ${dealer.city}.`}
            </p>
          </div>

          {/* Exclusive Showroom Offers Strip */}
          {offersCars.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {offersCars.map((car) => (
                <div
                  key={`offer-${car.id}`}
                  className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white border border-emerald-200 flex items-center justify-center shrink-0">
                      <Tag className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-emerald-950 truncate">
                        {car.name}: Save up to ₹{car.discountAmount.toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-emerald-800 truncate">{car.currentDiscount}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEnquiryState({ isOpen: true, kind: 'offer', car })}
                    className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-semibold shrink-0 transition-colors"
                  >
                    Claim Offer
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Cars Grid */}
          {dealer.cars.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dealer.cars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </section>

        {/* 7. OTHER SHOWROOMS OF THIS BRAND IN CITY */}
        {otherDealers.length > 0 && (
          <section className="mt-14 pt-8 border-t border-slate-200/80">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Other {brandLabel} Dealers in {dealer.city}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherDealers.map((other) => (
                <Link
                  key={other.id}
                  to={other.storePath}
                  className="bg-white border border-slate-200/80 hover:border-slate-400 rounded-2xl p-4 flex items-center justify-between transition-all shadow-sm group"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                      {other.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{other.area}, {other.city}</p>
                  </div>
                  <span className="text-xs font-semibold text-slate-700 group-hover:text-slate-900 flex items-center space-x-1">
                    <span>View Store</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Dealer Enquiry Modal */}
      <DealerEnquiryModal
        isOpen={enquiryState.isOpen}
        onClose={() => setEnquiryState({ isOpen: false, kind: 'price', car: null })}
        dealer={dealer}
        kind={enquiryState.kind}
        initialCar={enquiryState.car}
      />
    </div>
  );
}
