import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  Sparkles, 
  ShieldCheck, 
  Car, 
  SlidersHorizontal, 
  Search, 
  Check, 
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import { CARS_DATA, BUDGET_FILTERS } from '../data/carsData';
import { useCity } from '../context/CityContext';
import AIMatchmaker from '../components/AIMatchmaker';
import HeroAdBanner from '../components/HeroAdBanner';
import CarCard from '../components/CarCard';
import NativeAdBanner from '../components/NativeAdBanner';
import DiscountTicker from '../components/DiscountTicker';

export default function Home() {
  const { cityConfig } = useCity();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [bodyTypeFilter, setBodyTypeFilter] = useState('all'); // 'all' | 'SUV' | 'Compact SUV' | 'EV'
  const [searchKeyword, setSearchKeyword] = useState('');

  // Unique body types
  const bodyTypes = ['all', 'SUV', 'Compact SUV', 'EV'];

  // Filtered cars logic
  const filteredCars = useMemo(() => {
    return CARS_DATA.filter((car) => {
      // 1. Keyword search (Name, Brand, Tagline)
      if (searchKeyword.trim()) {
        const query = searchKeyword.toLowerCase();
        const matchesQuery =
          car.name.toLowerCase().includes(query) ||
          car.brand.toLowerCase().includes(query) ||
          car.tagline.toLowerCase().includes(query) ||
          car.fuelTypes.some((f) => f.toLowerCase().includes(query));
        if (!matchesQuery) return false;
      }

      // 2. Body Type filter
      if (bodyTypeFilter !== 'all') {
        if (bodyTypeFilter === 'EV') {
          if (car.bodyType !== 'EV' && !car.fuelTypes.includes('EV')) return false;
        } else if (car.bodyType !== bodyTypeFilter) {
          return false;
        }
      }

      // 3. Quick Budget / Safety pills
      if (selectedFilter === 'under-10l') {
        return car.exShowroomPrice.min <= 1000000;
      }
      if (selectedFilter === '10l-15l') {
        return car.exShowroomPrice.min <= 1500000 && car.exShowroomPrice.max >= 1000000;
      }
      if (selectedFilter === '15l-25l') {
        return car.exShowroomPrice.max >= 1500000;
      }
      if (selectedFilter === 'ev') {
        return car.bodyType === 'EV' || car.fuelTypes.includes('EV');
      }
      if (selectedFilter === 'safety-5') {
        return car.safetyRating.includes('5-Star');
      }

      return true;
    });
  }, [selectedFilter, bodyTypeFilter, searchKeyword]);

  return (
    <div className="min-h-screen">
      
      {/* 0. Full-Width Car Ad Showcase Banner (Top-Right Dots + Play/Pause, Bottom-Right Arrows) */}
      <HeroAdBanner />

      {/* 1. Hero Section + AI Car Matchmaker UI */}
      <AIMatchmaker />

      {/* Main Container for Catalog */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2. Quick Filter Pills (Body Type & Budget) */}
        <section id="car-grid" className="pt-8 pb-6 border-t border-slate-200/80">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900">
                Verified New Cars Catalog
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Showing {filteredCars.length} models with instant On-Road pricing in <span className="font-semibold text-slate-900">{cityConfig.name}</span>
              </p>
            </div>

            {/* In-Catalog Quick Search */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="Search Nexon, EV, Creta..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-slate-400 font-medium transition-all"
              />
              {searchKeyword && (
                <button
                  onClick={() => setSearchKeyword('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-800"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Preset Filters Row */}
          <div className="space-y-3">
            {/* Budget & Highlight Tabs */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
              <span className="text-xs font-semibold text-slate-500 shrink-0 mr-1 flex items-center space-x-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <span>Price & Safety:</span>
              </span>
              {BUDGET_FILTERS.map((filter) => {
                const isActive = selectedFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    onClick={() => setSelectedFilter(filter.id)}
                    className={`shrink-0 px-4 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-all ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            {/* Body Type Tabs */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
              <span className="text-xs font-semibold text-slate-500 shrink-0 mr-1 flex items-center space-x-1.5">
                <Car className="w-3.5 h-3.5 text-slate-400" />
                <span>Body Type:</span>
              </span>
              {bodyTypes.map((type) => {
                const isActive = bodyTypeFilter === type;
                return (
                  <button
                    key={type}
                    onClick={() => setBodyTypeFilter(type)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-slate-200/90 text-slate-900'
                        : 'bg-transparent hover:bg-slate-100 text-slate-500'
                    }`}
                  >
                    {type === 'all' ? 'All Body Types' : type}
                  </button>
                );
              })}
            </div>
          </div>

        </section>

        {/* 3. Bento Grid Car Cards (The Main Showcase) */}
        <section className="py-6">
          {filteredCars.length === 0 ? (
            <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center max-w-lg mx-auto">
              <Car className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-black mb-1">No Cars Match Your Filters</h3>
              <p className="text-xs text-zinc-500 mb-4">
                Try loosening your budget filters or search terms.
              </p>
              <button
                onClick={() => {
                  setSelectedFilter('all');
                  setBodyTypeFilter('all');
                  setSearchKeyword('');
                }}
                className="px-5 py-2.5 bg-black text-white rounded-xl text-xs font-semibold hover:bg-zinc-800 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </section>

        {/* 4. Native Ad Placement (Between Car Grid & Waiting Period Ticker) */}
        <NativeAdBanner />

        {/* 5. Real-Time "Discount & Waiting Period" Ticker */}
        <DiscountTicker />

      </main>

    </div>
  );
}
