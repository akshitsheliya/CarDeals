import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  MapPin,
  Clock,
  CheckCircle2,
  Tag,
  ArrowRight,
  ChevronDown,
  Navigation,
  Wrench,
  Sparkles,
  Building2,
  Store,
  X
} from 'lucide-react';
import { useCity } from '../context/CityContext';
import {
  DEALER_BRANDS,
  getAllDealersInCity,
  getShowroomOpenState
} from '../data/dealersData';
import DealerEnquiryModal from '../components/DealerEnquiryModal';

function CustomFilterPopover({ label, value, options, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    }
    if (isOpen) document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isOpen]);

  const activeLabel = options.find((o) => o.value === value)?.label || label;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between space-x-2 px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 transition-all cursor-pointer min-w-[140px]"
      >
        <span className="truncate">{activeLabel}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 sm:right-0 sm:left-auto top-full mt-1.5 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-40 p-1.5 max-h-64 overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-left transition-colors ${
                  isSelected
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <span className="text-[10px]">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function DealersPage() {
  const { cityConfig } = useCity();
  const cityName = cityConfig.name;
  const shortCity = cityName.split(' ')[0];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedArea, setSelectedArea] = useState('all');
  const [selectedChannel, setSelectedChannel] = useState('all');
  const [onlyService, setOnlyService] = useState(false);
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [sortBy, setSortBy] = useState('brand');

  // Enquiry modal state
  const [enquiryState, setEnquiryState] = useState({ isOpen: false, dealer: null, kind: 'price' });

  const allDealers = useMemo(() => getAllDealersInCity(cityName), [cityName]);
  const openState = useMemo(() => getShowroomOpenState(), []);

  // Areas available in active city
  const areaOptions = useMemo(() => {
    const uniqueAreas = [...new Set(allDealers.map((d) => d.area))].sort((a, b) => a.localeCompare(b));
    return [{ value: 'all', label: 'All Areas' }, ...uniqueAreas.map((a) => ({ value: a, label: a }))];
  }, [allDealers]);

  // Reset area if city changes and area no longer exists
  useEffect(() => {
    if (selectedArea !== 'all' && !areaOptions.some((a) => a.value === selectedArea)) {
      setSelectedArea('all');
    }
  }, [areaOptions, selectedArea]);

  // Helper to match filters
  const matchesFilters = (dealer, skipBrand = false) => {
    if (!skipBrand && selectedBrand !== 'all' && dealer.brandSlug !== selectedBrand) return false;
    if (selectedArea !== 'all' && dealer.area !== selectedArea) return false;
    if (selectedChannel !== 'all' && dealer.channel !== selectedChannel) return false;
    if (onlyService && !dealer.services.includes('Service')) return false;
    if (onlyOffers && !dealer.bestOfferCar) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const hay = `${dealer.name} ${dealer.area} ${dealer.city} ${dealer.brand.name} ${dealer.channel} ${dealer.cars
        .map((c) => c.name)
        .join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  };

  // Brand counts respecting current non-brand filters
  const brandCounts = useMemo(() => {
    const counts = { all: allDealers.filter((d) => matchesFilters(d, true)).length };
    DEALER_BRANDS.forEach((b) => {
      counts[b.slug] = allDealers.filter((d) => matchesFilters(d, true) && d.brandSlug === b.slug).length;
    });
    return counts;
  }, [allDealers, selectedArea, selectedChannel, onlyService, onlyOffers, searchQuery]);

  // Filtered & sorted list
  const displayedDealers = useMemo(() => {
    const list = allDealers.filter((d) => matchesFilters(d, false));
    list.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'area') return a.area.localeCompare(b.area) || a.name.localeCompare(b.name);
      if (sortBy === 'offer') {
        const oa = a.bestOfferCar?.discountAmount || 0;
        const ob = b.bestOfferCar?.discountAmount || 0;
        return ob - oa || a.name.localeCompare(b.name);
      }
      if (sortBy === 'cars') return b.cars.length - a.cars.length || a.name.localeCompare(b.name);
      return a.brand.name.localeCompare(b.brand.name) || a.name.localeCompare(b.name);
    });
    return list;
  }, [allDealers, selectedBrand, selectedArea, selectedChannel, onlyService, onlyOffers, searchQuery, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() ||
    selectedBrand !== 'all' ||
    selectedArea !== 'all' ||
    selectedChannel !== 'all' ||
    onlyService ||
    onlyOffers;

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedBrand('all');
    setSelectedArea('all');
    setSelectedChannel('all');
    setOnlyService(false);
    setOnlyOffers(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-28">
      {/* 1. SCROLLABLE PAGE HEADER (Moves naturally with scroll) */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-2 text-xs font-medium text-slate-500 mb-2">
            <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold">Authorised Dealers</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Authorised Car Dealers in <span className="text-sky-700">{shortCity}</span>
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Explore verified OEM showrooms, live workshop hours, exclusive dealer offers & book direct test drives.
              </p>
            </div>

            <div className="flex items-center space-x-3 text-xs font-semibold">
              <div className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border ${
                openState.open
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                  : 'bg-amber-50 text-amber-700 border-amber-200/80'
              }`}>
                <Clock className="w-3.5 h-3.5" />
                <span>{openState.text}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* 2. FILTER & SEARCH BAR */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-sm mb-6 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search showroom, area, brand or car model..."
                className="w-full pl-10 pr-8 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-400 font-medium text-slate-900"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Area Filter Popover */}
            <CustomFilterPopover
              label="All Areas"
              value={selectedArea}
              options={areaOptions}
              onChange={setSelectedArea}
            />

            {/* Maruti Channel Filter (when Maruti Suzuki selected) */}
            {selectedBrand === 'maruti-suzuki' && (
              <CustomFilterPopover
                label="NEXA + Arena"
                value={selectedChannel}
                options={[
                  { value: 'all', label: 'NEXA + Arena' },
                  { value: 'NEXA', label: 'NEXA only' },
                  { value: 'Arena', label: 'Arena only' }
                ]}
                onChange={setSelectedChannel}
              />
            )}

            {/* Toggle Chips: Service Workshop & Live Offers */}
            <button
              type="button"
              onClick={() => setOnlyService(!onlyService)}
              className={`inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                onlyService
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Service Workshop</span>
            </button>

            <button
              type="button"
              onClick={() => setOnlyOffers(!onlyOffers)}
              className={`inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                onlyOffers
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Live Offers</span>
            </button>

            {/* Sort Popover */}
            <CustomFilterPopover
              label="Sort: Brand"
              value={sortBy}
              options={[
                { value: 'brand', label: 'Sort: Brand' },
                { value: 'name', label: 'Sort: Name (A–Z)' },
                { value: 'area', label: 'Sort: Area (A–Z)' },
                { value: 'offer', label: 'Sort: Biggest Offer' },
                { value: 'cars', label: 'Sort: Most Models' }
              ]}
              onChange={setSortBy}
            />
          </div>

          {/* Brand Pill Strip */}
          <div className="pt-3 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              type="button"
              onClick={() => {
                setSelectedBrand('all');
                setSelectedChannel('all');
              }}
              className={`shrink-0 inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                selectedBrand === 'all'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <span>All Brands</span>
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                selectedBrand === 'all' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                {brandCounts.all}
              </span>
            </button>

            {DEALER_BRANDS.map((brand) => {
              const count = brandCounts[brand.slug] || 0;
              const isSelected = selectedBrand === brand.slug;
              return (
                <button
                  key={brand.slug}
                  type="button"
                  disabled={count === 0}
                  onClick={() => {
                    setSelectedBrand(brand.slug);
                    if (brand.slug !== 'maruti-suzuki') setSelectedChannel('all');
                  }}
                  className={`shrink-0 inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all disabled:opacity-40 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="w-5 h-5 object-contain rounded bg-white p-0.5 shrink-0"
                  />
                  <span>{brand.name}</span>
                  <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count & Clear Filters */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-slate-600">
            Showing <strong className="text-slate-900">{displayedDealers.length}</strong> authorised showroom{displayedDealers.length === 1 ? '' : 's'} in <strong className="text-slate-900">{shortCity}</strong>
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* 3. DEALERS LIST */}
        {displayedDealers.length === 0 ? (
          <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center">
            <Store className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-1">No Showrooms Match Your Filters</h3>
            <p className="text-sm text-slate-500 mb-4">
              Try clearing your area or service filter to view all authorised dealers in {shortCity}.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {displayedDealers.map((dealer) => {
              const showroomPhoto = dealer.photos[0]?.src;
              const showcaseCar = dealer.cars[0];

              return (
                <article
                  key={`${dealer.brandSlug}-${dealer.channel}-${dealer.id}`}
                  className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden hover:border-slate-300 hover:shadow-lg transition-all duration-200 flex flex-col sm:flex-row"
                >
                  {/* Left: Showroom Photo or Clean Brand Showcase */}
                  <Link
                    to={dealer.storePath}
                    className="relative sm:w-52 md:w-56 shrink-0 aspect-[16/10] sm:aspect-auto bg-slate-100 overflow-hidden group block"
                  >
                    {showroomPhoto ? (
                      <img
                        src={showroomPhoto}
                        alt={`${dealer.name} showroom`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 flex flex-col justify-between">
                        <div className="flex items-center space-x-2">
                          <img
                            src={dealer.brand.logo}
                            alt={dealer.brand.name}
                            className="w-8 h-8 object-contain bg-white rounded-lg p-1"
                          />
                          <span className="text-xs font-bold text-white tracking-wide">
                            {dealer.brand.name}{dealer.channel ? ` ${dealer.channel}` : ''}
                          </span>
                        </div>
                        {showcaseCar ? (
                          <img
                            src={showcaseCar.image}
                            alt={showcaseCar.name}
                            className="w-full h-24 object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <Building2 className="w-12 h-12 text-slate-600 self-end" />
                        )}
                      </div>
                    )}

                    {/* Open/Closed Pill Over Media */}
                    <div className="absolute top-3 left-3">
                      <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md border ${
                        openState.open
                          ? 'bg-emerald-50/95 text-emerald-700 border-emerald-200/80'
                          : 'bg-white/95 text-slate-700 border-slate-200/80'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${openState.open ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                        <span>{openState.shortText}</span>
                      </span>
                    </div>
                  </Link>

                  {/* Right: Showroom Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      {/* Brand + Authorised Tag */}
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="inline-flex items-center space-x-1 text-[11px] font-semibold text-sky-700 bg-sky-50 border border-sky-200/70 px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3 shrink-0" />
                          <span>Authorised {dealer.brand.name}{dealer.channel ? ` ${dealer.channel}` : ''}</span>
                        </span>
                      </div>

                      {/* Dealer Name */}
                      <Link
                        to={dealer.storePath}
                        className="text-lg font-bold text-slate-900 hover:text-sky-700 transition-colors block truncate"
                      >
                        {dealer.name}
                      </Link>

                      {/* Address & Hours */}
                      <div className="mt-1.5 space-y-1 text-xs text-slate-500">
                        <p className="flex items-center space-x-1.5 truncate">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{dealer.area}, {dealer.city}</span>
                        </p>
                        <p className="flex items-center space-x-1.5 truncate">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{openState.text}</span>
                        </p>
                      </div>

                      {/* Models Sold */}
                      {dealer.cars.length > 0 && (
                        <div className="mt-3 text-xs text-slate-600">
                          <span className="font-semibold text-slate-700">Sells: </span>
                          {dealer.cars.slice(0, 4).map((car, i) => (
                            <React.Fragment key={car.id}>
                              <Link to={`/car/${car.id}`} className="hover:underline text-slate-800 font-medium">
                                {car.name}
                              </Link>
                              {i < Math.min(dealer.cars.length, 4) - 1 && ', '}
                            </React.Fragment>
                          ))}
                        </div>
                      )}

                      {/* Services Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {dealer.services.map((svc) => (
                          <span
                            key={svc}
                            className="px-2.5 py-0.5 rounded-lg text-[11px] font-medium bg-slate-100 text-slate-600"
                          >
                            {svc}
                          </span>
                        ))}
                      </div>

                      {/* Highlighted Offer Strip */}
                      {dealer.bestOfferCar && (
                        <div className="mt-3 px-3 py-2 rounded-xl bg-emerald-50/80 border border-emerald-200/70 flex items-center space-x-2 text-xs">
                          <Tag className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="text-emerald-900 font-semibold truncate">
                            Save up to ₹{dealer.bestOfferCar.discountAmount.toLocaleString('en-IN')} on {dealer.bestOfferCar.name}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action Row */}
                    <div className="pt-4 mt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEnquiryState({ isOpen: true, dealer, kind: 'price' })}
                        className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-all shadow-sm"
                      >
                        Get Best Price
                      </button>

                      <Link
                        to={dealer.storePath}
                        className="inline-flex items-center space-x-1 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-xl text-xs font-semibold transition-all"
                      >
                        <span>View Store</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <a
                        href={dealer.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 px-3 py-2 text-slate-500 hover:text-slate-900 rounded-xl text-xs font-semibold transition-colors ml-auto"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Directions</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="text-xs text-slate-400 mt-8 text-center">
          Showroom hours are typical (Mon–Sat 9:30 AM – 7:30 PM, Sun 10 AM – 6 PM). Call ahead on public holidays.
        </p>
      </div>

      {/* Dealer Enquiry Dialog */}
      <DealerEnquiryModal
        isOpen={enquiryState.isOpen}
        onClose={() => setEnquiryState({ isOpen: false, dealer: null, kind: 'price' })}
        dealer={enquiryState.dealer}
        kind={enquiryState.kind}
      />
    </div>
  );
}
