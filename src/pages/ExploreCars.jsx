import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Sparkles, 
  Filter, 
  SlidersHorizontal, 
  RotateCcw, 
  Shield, 
  Clock, 
  Tag, 
  Fuel, 
  ArrowRight, 
  GitCompare, 
  Check, 
  ChevronDown, 
  LockOpen, 
  Zap, 
  ArrowUpRight,
  TrendingUp,
  Percent,
  CheckCircle2,
  X
} from 'lucide-react';
import { CARS_DATA } from '../data/carsData';
import { useCity } from '../context/CityContext';
import { useCompare } from '../context/CompareContext';

function CustomSortPopover({ sortBy, onSortChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    }
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const sortOptions = [
    { key: 'featured', label: 'Featured / Best Match' },
    { key: 'price-asc', label: 'Price: Low to High' },
    { key: 'price-desc', label: 'Price: High to Low' },
    { key: 'waiting', label: 'Shortest Waiting Period' },
    { key: 'discount', label: 'Highest Cash Discount' }
  ];

  const currentLabel = sortOptions.find(o => o.key === sortBy)?.label || 'Featured';

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3.5 py-2 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-xl text-xs font-bold text-black focus:outline-none focus:border-black cursor-pointer shadow-subtle transition-all"
      >
        <span>{currentLabel}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1.5 w-52 bg-white border border-zinc-300 rounded-2xl shadow-2xl z-50 p-2 animate-in fade-in zoom-in-95 duration-150">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 px-2 py-1">
            Sort Catalog
          </p>
          {sortOptions.map((opt) => {
            const isSelected = sortBy === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  onSortChange(opt.key);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium text-left transition-colors ${
                  isSelected ? 'bg-black text-white font-bold' : 'hover:bg-zinc-100 text-zinc-800'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <span className="text-[10px] text-white font-bold">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ExploreCars() {
  const { cityConfig, calculateCarRange, formatRupees, formatLakh } = useCity();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  // Natural Language & Search Bar State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSmartTag, setActiveSmartTag] = useState(null);

  // Precision Filter States
  const [budgetFilter, setBudgetFilter] = useState('all'); // 'all' | 'under-10l' | '10l-15l' | '15l-25l'
  const [selectedBodyTypes, setSelectedBodyTypes] = useState([]);
  const [selectedFuels, setSelectedFuels] = useState([]);
  const [selectedTransmission, setSelectedTransmission] = useState('all'); // 'all' | 'manual' | 'automatic'
  
  // Smart Toggles
  const [only5Star, setOnly5Star] = useState(false);
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);

  // Sorting
  const [sortBy, setSortBy] = useState('featured'); // 'featured' | 'price-asc' | 'price-desc' | 'waiting' | 'discount'

  // Smart tag click handler
  const handleSmartTagClick = (tagKey, tagPrompt) => {
    if (activeSmartTag === tagKey) {
      setActiveSmartTag(null);
      setSearchQuery('');
      setOnly5Star(false);
      setOnlyDiscounted(false);
      return;
    }

    setActiveSmartTag(tagKey);
    if (tagKey === 'instant-delivery') {
      setSearchQuery('immediate');
    } else if (tagKey === '5-star') {
      setOnly5Star(true);
      setSearchQuery('');
    } else if (tagKey === 'highest-discount') {
      setOnlyDiscounted(true);
      setSortBy('discount');
      setSearchQuery('');
    } else if (tagKey === 'ev-mileage') {
      setSelectedFuels(['EV', 'Hybrid']);
      setSearchQuery('');
    }
  };

  // Toggle multi-select array helper
  const toggleArrayItem = (setter, item) => {
    setter((prev) => 
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  // Reset all filters
  const resetAllFilters = () => {
    setSearchQuery('');
    setActiveSmartTag(null);
    setBudgetFilter('all');
    setSelectedBodyTypes([]);
    setSelectedFuels([]);
    setSelectedTransmission('all');
    setOnly5Star(false);
    setOnlyDiscounted(false);
    setSortBy('featured');
  };

  // Pre-calculate body type counts across entire catalog
  const bodyTypeCounts = useMemo(() => {
    const counts = { SUV: 0, "Compact SUV": 0, EV: 0 };
    CARS_DATA.forEach((car) => {
      if (counts[car.bodyType] !== undefined) {
        counts[car.bodyType]++;
      }
      if (car.bodyType === 'EV' || car.fuelTypes.includes('EV')) {
        counts.EV++;
      }
    });
    return counts;
  }, []);

  // Filtered & Sorted cars calculation
  const filteredCars = useMemo(() => {
    let result = CARS_DATA.filter((car) => {
      // 1. Text Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesText = 
          car.name.toLowerCase().includes(q) ||
          car.brand.toLowerCase().includes(q) ||
          car.tagline.toLowerCase().includes(q) ||
          car.waitingPeriod.toLowerCase().includes(q) ||
          car.fuelTypes.some((f) => f.toLowerCase().includes(q));
        if (!matchesText) return false;
      }

      // 2. Budget Filter
      if (budgetFilter === 'under-10l' && car.exShowroomPrice.min > 1000000) return false;
      if (budgetFilter === '10l-15l' && (car.exShowroomPrice.min > 1500000 || car.exShowroomPrice.max < 1000000)) return false;
      if (budgetFilter === '15l-25l' && car.exShowroomPrice.max < 1500000) return false;

      // 3. Body Type Filter
      if (selectedBodyTypes.length > 0) {
        const matchesBody = selectedBodyTypes.some((bt) => {
          if (bt === 'EV') return car.bodyType === 'EV' || car.fuelTypes.includes('EV');
          return car.bodyType === bt;
        });
        if (!matchesBody) return false;
      }

      // 4. Fuel Type Filter
      if (selectedFuels.length > 0) {
        const matchesFuel = selectedFuels.some((fuel) => car.fuelTypes.includes(fuel));
        if (!matchesFuel) return false;
      }

      // 5. Transmission Filter
      if (selectedTransmission !== 'all') {
        const hasTrans = car.transmissions.some((t) => 
          selectedTransmission === 'automatic' 
            ? t.toLowerCase().includes('auto') || t.toLowerCase().includes('dca') || t.toLowerCase().includes('amt') || t.toLowerCase().includes('cvt')
            : t.toLowerCase().includes('manual')
        );
        if (!hasTrans) return false;
      }

      // 6. 5-Star Safety Only
      if (only5Star && !car.safetyRating.includes('5-Star')) return false;

      // 7. Has Cash Discount
      if (onlyDiscounted && (!car.discountAmount || car.discountAmount <= 0)) return false;

      return true;
    });

    // Sorting Logic
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.exShowroomPrice.min - b.exShowroomPrice.min);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.exShowroomPrice.max - a.exShowroomPrice.max);
    } else if (sortBy === 'waiting') {
      result.sort((a, b) => {
        const aImm = a.waitingPeriod.toLowerCase().includes('immediate');
        const bImm = b.waitingPeriod.toLowerCase().includes('immediate');
        if (aImm) return -1;
        if (bImm) return 1;
        return 0;
      });
    } else if (sortBy === 'discount') {
      result.sort((a, b) => b.discountAmount - a.discountAmount);
    }

    return result;
  }, [searchQuery, budgetFilter, selectedBodyTypes, selectedFuels, selectedTransmission, only5Star, onlyDiscounted, sortBy]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 pb-28 selection:bg-black selection:text-white">
      
      {/* 1. TOP AI NATURAL LANGUAGE FILTER BAR */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          
          <div className="flex flex-col md:flex-row items-center gap-3">
            {/* Search Input Box */}
            <div className="relative w-full md:w-80 lg:w-96">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. 'Sunroof SUV under 15L' or 'EV'..."
                className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:border-black font-semibold placeholder:text-zinc-400 transition-all shadow-subtle"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-black rounded-lg"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Smart Tag Chips */}
            <div className="flex items-center space-x-2 overflow-x-auto w-full pb-1 md:pb-0 scrollbar-none">
              {[
                { key: 'instant-delivery', label: '⚡ Instant Delivery (< 2 Weeks)' },
                { key: '5-star', label: '🛡️ 5-Star Safety Only' },
                { key: 'highest-discount', label: '💰 Highest Cash Discounts' },
                { key: 'ev-mileage', label: '🌱 Best Mileage / EVs' }
              ].map((tag) => {
                const isSelected = activeSmartTag === tag.key;
                return (
                  <button
                    key={tag.key}
                    onClick={() => handleSmartTagClick(tag.key, tag.label)}
                    className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                      isSelected
                        ? 'bg-black text-white border-black shadow-subtle'
                        : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border-zinc-200'
                    }`}
                  >
                    {tag.label}
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Main Grid: Left Sidebar (3 Cols) + Right Content Area (9 Cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 2. LEFT SIDEBAR: PRECISION MONOCHROME FILTERS (3 Cols) */}
          <aside className="lg:col-span-3 bg-white border border-zinc-200 rounded-3xl p-5 sm:p-6 shadow-subtle space-y-6">
            
            {/* Sidebar Header & Reset */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
              <div className="flex items-center space-x-2">
                <SlidersHorizontal className="w-4 h-4 text-black" />
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-black">
                  Filters
                </h3>
              </div>
              <button
                onClick={resetAllFilters}
                className="text-xs font-bold text-zinc-500 hover:text-black transition-colors flex items-center space-x-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset All</span>
              </button>
            </div>

            {/* Smart Toggles Section */}
            <div className="space-y-3 pb-5 border-b border-zinc-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-2">
                Instant Filters
              </span>

              {/* Toggle 1: 5-Star Rated */}
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-xs font-semibold text-zinc-700 group-hover:text-black">
                  5-Star NCAP Only
                </span>
                <input
                  type="checkbox"
                  checked={only5Star}
                  onChange={(e) => setOnly5Star(e.target.checked)}
                  className="w-4 h-4 rounded text-black accent-black cursor-pointer"
                />
              </label>

              {/* Toggle 2: Has Cash Discount */}
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-xs font-semibold text-zinc-700 group-hover:text-black">
                  Festive Discounts Active
                </span>
                <input
                  type="checkbox"
                  checked={onlyDiscounted}
                  onChange={(e) => setOnlyDiscounted(e.target.checked)}
                  className="w-4 h-4 rounded text-black accent-black cursor-pointer"
                />
              </label>
            </div>

            {/* Filter 1: Budget */}
            <div className="space-y-2 pb-5 border-b border-zinc-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Budget (Ex-Showroom)
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'all', label: 'All Budgets' },
                  { id: 'under-10l', label: 'Under ₹10L' },
                  { id: '10l-15l', label: '₹10L - ₹15L' },
                  { id: '15l-25l', label: '₹15L - ₹25L' }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBudgetFilter(b.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all border text-center ${
                      budgetFilter === b.id
                        ? 'bg-black text-white border-black shadow-subtle'
                        : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border-zinc-200'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter 2: Body Silhouette with Counts */}
            <div className="space-y-2 pb-5 border-b border-zinc-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Body Silhouette
              </span>
              <div className="space-y-1.5">
                {['SUV', 'Compact SUV', 'EV'].map((bt) => {
                  const isChecked = selectedBodyTypes.includes(bt);
                  return (
                    <button
                      key={bt}
                      onClick={() => toggleArrayItem(setSelectedBodyTypes, bt)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all border text-left ${
                        isChecked
                          ? 'bg-zinc-900 text-white border-zinc-900'
                          : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border-zinc-200'
                      }`}
                    >
                      <span>{bt}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${isChecked ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-200 text-zinc-600'}`}>
                        {bodyTypeCounts[bt] || 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter 3: Fuel Type */}
            <div className="space-y-2 pb-5 border-b border-zinc-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Fuel Powertrain
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['Petrol', 'Diesel', 'EV', 'Hybrid', 'CNG'].map((fuel) => {
                  const isChecked = selectedFuels.includes(fuel);
                  return (
                    <button
                      key={fuel}
                      onClick={() => toggleArrayItem(setSelectedFuels, fuel)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                        isChecked
                          ? 'bg-black text-white border-black'
                          : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-600 border-zinc-200'
                      }`}
                    >
                      {fuel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter 4: Transmission */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Transmission
              </span>
              <div className="grid grid-cols-3 gap-1.5 bg-zinc-100 p-1 rounded-xl">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'manual', label: 'Manual' },
                  { id: 'automatic', label: 'Automatic' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTransmission(t.id)}
                    className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                      selectedTransmission === t.id
                        ? 'bg-black text-white shadow-subtle'
                        : 'text-zinc-600 hover:text-black'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

          </aside>

          {/* 3. RIGHT CONTENT AREA: TOP BAR, CAR GRID & NATIVE SPONSORED SPOTLIGHT (9 Cols) */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Top Bar: Count & Sorting */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-subtle">
              <div>
                <h2 className="text-lg font-bold text-zinc-800">
                  {filteredCars.length} New Cars Found
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Calculated with live on-road taxes in <strong className="text-black">{cityConfig.name}</strong> (No Phone Number Required)
                </p>
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center space-x-2 shrink-0">
                <span className="text-xs font-semibold text-zinc-500">Sort By:</span>
                <CustomSortPopover
                  sortBy={sortBy}
                  onSortChange={(val) => setSortBy(val)}
                />
              </div>
            </div>

            {/* Zero Results State */}
            {filteredCars.length === 0 ? (
              <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center max-w-md mx-auto">
                <Search className="w-10 h-10 text-zinc-300 mx-auto mb-3" />
                <h3 className="text-base font-extrabold text-black mb-1">
                  No Cars Match Your Filters
                </h3>
                <p className="text-xs text-zinc-500 mb-5">
                  Try loosening your budget, fuel type, or transmission filters to view available inventory.
                </p>
                <button
                  onClick={resetAllFilters}
                  className="px-5 py-2.5 bg-black text-white rounded-xl text-xs font-bold hover:bg-zinc-800 transition-colors shadow-subtle"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              /* Car Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredCars.map((car, idx) => {
                  const priceRange = calculateCarRange(car);
                  const isCompared = isInCompare(car.id);
                  const vfmVariant = car.variants.find((v) => v.isVFM) || car.variants[1] || car.variants[0];

                  return (
                    <React.Fragment key={car.id}>
                      
                      {/* Car Bento Card */}
                      <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-slate-300 hover:shadow-lg transition-all flex flex-col justify-between group">
                        
                        {/* Image Container — Clean, Unobstructed Studio Shot */}
                        <div className="relative aspect-[16/10] bg-white p-4 sm:p-5 flex items-center justify-center overflow-hidden border-b border-slate-100">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-full h-full object-contain group-hover:scale-103 transition-transform duration-500"
                            loading="lazy"
                          />

                          {/* Top-Left: Subtle Safety Pill */}
                          <div className="absolute top-3 left-3">
                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                              car.safetyRating?.includes('5-Star')
                                ? 'bg-sky-50/95 text-sky-700 border-sky-200/80'
                                : 'bg-slate-50/95 text-slate-700 border-slate-200/80'
                            }`}>
                              {car.safetyRating.split('(')[0].replace('★', '').trim()}
                            </span>
                          </div>

                          {/* Top-Right: Delivery Wait Pill */}
                          <div className="absolute top-3 right-3">
                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                              car.waitingPeriod?.toLowerCase().includes('immediate')
                                ? 'bg-emerald-50/95 text-emerald-700 border-emerald-200/80'
                                : 'bg-amber-50/95 text-amber-700 border-amber-200/80'
                            }`}>
                              {car.waitingPeriod.split('in')[0].trim()}
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                          
                          <div>
                            <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-1.5">
                              <span>{car.brand} · {car.bodyType}</span>
                              <span className="text-slate-600 font-semibold">{car.seatingCapacity}</span>
                            </div>

                            <h3 className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-slate-700 transition-colors">
                              {car.name}
                            </h3>

                            <p className="text-sm text-slate-500 line-clamp-1 mt-1 mb-4">
                              {car.tagline}
                            </p>

                            {/* On-Road Price Block */}
                            <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-100 mb-3">
                              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                                <span className="font-medium">Est. On-Road ({cityConfig.name.split(' ')[0]})</span>
                                <span>Incl. RTO & Ins.</span>
                              </div>
                              <span className="text-xl font-extrabold text-slate-900 tracking-tight">
                                {priceRange.displayRange}
                              </span>
                            </div>

                            {/* Discount Strip if active */}
                            {car.currentDiscount && car.discountAmount > 0 && (
                              <div className="px-3 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200/60 mb-3 flex items-center justify-between text-xs font-semibold text-emerald-800">
                                <span className="truncate">{car.currentDiscount}</span>
                                <span className="text-emerald-600 shrink-0 ml-2">Offer</span>
                              </div>
                            )}

                            {/* VFM Variant Mention */}
                            <div className="p-3 rounded-xl bg-slate-50/60 border border-slate-200/70 mb-4 text-xs">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 block">
                                ★ Recommended VFM Trim
                              </span>
                              <div className="flex items-center justify-between mt-1 gap-2">
                                <span className="font-bold text-slate-900 truncate">{vfmVariant.name}</span>
                                <span className="font-bold text-slate-900 shrink-0">{formatRupees(vfmVariant.price)}</span>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="pt-3 border-t border-slate-100 flex items-center space-x-2.5">
                            <Link
                              to={`/car/${car.id}`}
                              className="flex-1 inline-flex items-center justify-center space-x-1.5 py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-all shadow-sm"
                            >
                              <span>View Details</span>
                              <ArrowRight className="w-4 h-4" />
                            </Link>

                            <button
                              onClick={() => {
                                if (isCompared) {
                                  removeFromCompare(car.id);
                                } else {
                                  addToCompare(car);
                                }
                              }}
                              className={`py-2.5 px-3.5 rounded-xl text-xs font-semibold border transition-all flex items-center space-x-1.5 ${
                                isCompared
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {isCompared ? <Check className="w-4 h-4" /> : <GitCompare className="w-4 h-4" />}
                              <span>{isCompared ? 'Added' : 'Compare'}</span>
                            </button>
                          </div>

                        </div>

                      </div>

                      {/* INJECT NATIVE SPONSORED CARD AFTER 2ND CAR */}
                      {idx === 1 && (
                        <div className="bg-white border border-zinc-300 rounded-3xl p-6 shadow-elevated flex flex-col justify-between relative overflow-hidden group md:col-span-2">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-zinc-100 text-black px-2.5 py-1 rounded-md border border-zinc-200">
                              SPONSORED • DEAL OF THE MONTH
                            </span>
                            <span className="text-xs text-zinc-500 font-semibold">Verified Bank Partner</span>
                          </div>

                          <div>
                            <h4 className="text-xl font-extrabold text-black mb-1">
                              Pre-Approved New Car Loan at 8.4% Fixed ROI
                            </h4>
                            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-4 max-w-2xl">
                              Get 100% on-road funding with zero dealer commissions. Enjoy zero foreclosure charges, free FASTag issuance, and 60-second in-principle sanction with no impact on credit score.
                            </p>

                            <div className="flex flex-wrap gap-4 text-xs font-semibold text-zinc-800 mb-4">
                              <span className="flex items-center space-x-1.5">
                                <CheckCircle2 className="w-4 h-4 text-black" />
                                <span>Zero Processing Fee</span>
                              </span>
                              <span className="flex items-center space-x-1.5">
                                <CheckCircle2 className="w-4 h-4 text-black" />
                                <span>Up to 7 Years Tenure</span>
                              </span>
                              <span className="flex items-center space-x-1.5">
                                <CheckCircle2 className="w-4 h-4 text-black" />
                                <span>Zero Sales Calls</span>
                              </span>
                            </div>
                          </div>

                          <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                            <span className="text-xs text-zinc-500 font-medium">Valid for all new car bookings in {cityConfig.name.split(' ')[0]}</span>
                            <button
                              onClick={() => alert("Pre-approved loan check initiated. Zero phone calls guarantee active.")}
                              className="inline-flex items-center space-x-1.5 px-4 py-2 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition-all shadow-subtle"
                            >
                              <span>Check Loan Limit</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}

                    </React.Fragment>
                  );
                })}
              </div>
            )}

          </main>

        </div>

      </div>

    </div>
  );
}
