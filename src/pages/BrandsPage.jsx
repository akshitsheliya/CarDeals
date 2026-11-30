import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Car, 
  MapPin, 
  CheckCircle2,
  Tag,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { BRANDS_DATA } from '../data/brandsData';
import { CARS_DATA } from '../data/carsData';
import { useCity } from '../context/CityContext';
import CarCard from '../components/CarCard';

export default function BrandsPage() {
  const { cityConfig } = useCity();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeBrandSlug, setActiveBrandSlug] = useState('tata');

  // Categories
  const categories = [
    { id: 'all', label: 'All Brands (38)' },
    { id: 'Mass Market', label: 'Popular & Mass Market' },
    { id: 'Luxury', label: 'Luxury' },
    { id: 'Electric', label: 'Electric Pioneers' },
    { id: 'Super Luxury', label: 'Super Luxury & Sports' }
  ];

  // Filtered brands
  const filteredBrands = useMemo(() => {
    return BRANDS_DATA.filter((brand) => {
      const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || brand.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Deciding how many brands to display based on expand state and search
  const displayedBrands = useMemo(() => {
    if (searchQuery.trim() || selectedCategory !== 'all') {
      return filteredBrands;
    }
    return isExpanded ? filteredBrands : filteredBrands.slice(0, 12);
  }, [filteredBrands, isExpanded, searchQuery, selectedCategory]);

  // Selected brand details
  const activeBrand = BRANDS_DATA.find((b) => b.slug === activeBrandSlug) || BRANDS_DATA[1];

  // Cars for the selected brand from catalog
  const brandCars = useMemo(() => {
    return CARS_DATA.filter((car) => 
      car.brand.toLowerCase() === activeBrand.name.toLowerCase() ||
      (activeBrand.slug === 'maruti-suzuki' && car.brand.toLowerCase().includes('maruti')) ||
      (activeBrand.slug === 'tata' && car.brand.toLowerCase().includes('tata')) ||
      (activeBrand.slug === 'mahindra' && car.brand.toLowerCase().includes('mahindra')) ||
      (activeBrand.slug === 'hyundai' && car.brand.toLowerCase().includes('hyundai')) ||
      (activeBrand.slug === 'toyota' && car.brand.toLowerCase().includes('toyota'))
    );
  }, [activeBrand]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 pb-28 selection:bg-black selection:text-white">
      
      {/* 1. TOP HEADER & BREADCRUMB */}
      <div className="bg-white border-b border-zinc-200 sticky top-16 sm:top-20 z-30 shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-zinc-400 mb-1">
              <Link to="/" className="hover:text-black transition-colors">Home</Link>
              <span>/</span>
              <Link to="/cars" className="hover:text-black transition-colors">New Cars</Link>
              <span>/</span>
              <span className="text-zinc-800 font-bold">All Brands</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-zinc-800">
              New Cars — All Brands in India
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brand (e.g. Tata, BMW)..."
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-black font-medium transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-black"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* 2. CATEGORY PILLS */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setIsExpanded(true);
              }}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-black text-white border-black shadow-subtle'
                  : 'bg-white hover:bg-zinc-50 text-zinc-700 border-zinc-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 3. ALL BRANDS GRID */}
        <div className="bg-white border border-zinc-200 rounded-3xl p-5 sm:p-7 shadow-subtle mb-10">
          
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-100">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-zinc-800">
                Popular Car Brands
              </h2>
              <p className="text-xs text-zinc-500">
                Click any brand to explore models, ex-showroom pricing, and verified dealer discounts in {cityConfig.name.split(' ')[0]}
              </p>
            </div>
            <span className="text-xs font-bold text-zinc-400 bg-zinc-100 px-3 py-1 rounded-full">
              {filteredBrands.length} Brands Available
            </span>
          </div>

          {/* Logo Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {displayedBrands.map((brand) => {
              const isActive = brand.slug === activeBrandSlug;
              return (
                <div
                  key={brand.id}
                  onClick={() => setActiveBrandSlug(brand.slug)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col items-center justify-center text-center group relative ${
                    isActive
                      ? 'border-black bg-zinc-50 shadow-subtle ring-1 ring-black'
                      : 'border-zinc-200 hover:border-zinc-400 bg-white hover:bg-zinc-50/50'
                  }`}
                >
                  {/* Brand Logo Container */}
                  <div className="w-16 h-12 flex items-center justify-center mb-2.5">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="max-h-10 max-w-full object-contain group-hover:scale-110 transition-transform duration-200"
                      loading="lazy"
                    />
                  </div>

                  {/* Brand Name */}
                  <h3 className="text-xs sm:text-sm font-bold text-zinc-800 group-hover:text-black truncate w-full">
                    {brand.name}
                  </h3>

                  {/* Model Count & Price */}
                  <span className="text-[10px] text-zinc-500 mt-0.5">
                    {brand.carCount} Models
                  </span>
                  <span className="text-[10px] font-semibold text-zinc-700 mt-0.5">
                    From {brand.startingPrice}
                  </span>

                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-black absolute bottom-2" />
                  )}
                </div>
              );
            })}
          </div>

          {/* View More / Less Toggle Button (matching CarWale reference) */}
          {!searchQuery && selectedCategory === 'all' && (
            <div className="mt-6 pt-4 border-t border-zinc-100 flex justify-center">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-bold bg-zinc-100 hover:bg-zinc-200 text-zinc-800 transition-all border border-zinc-200 shadow-subtle group"
              >
                <span>{isExpanded ? 'View Less Brands' : `View More Brands (${BRANDS_DATA.length})`}</span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                ) : (
                  <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                )}
              </button>
            </div>
          )}

        </div>

        {/* 4. ACTIVE BRAND SHOWCASE: MODELS & DEALS */}
        <div className="space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-black" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  FEATURED BRAND CATALOG
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-800 mt-0.5">
                {activeBrand.name} Cars in India
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500">
                Official models, calculated on-road prices in <strong className="text-black">{cityConfig.name}</strong>, and zero-spam deal locking.
              </p>
            </div>

            <Link
              to="/cars"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-zinc-700 hover:text-black transition-colors self-start sm:self-auto"
            >
              <span>Explore Entire Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Cars Grid */}
          {brandCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {brandCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-zinc-200 rounded-3xl p-10 text-center max-w-xl mx-auto shadow-subtle">
              <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mx-auto mb-3">
                <Car className="w-6 h-6 text-zinc-400" />
              </div>
              <h3 className="text-base font-bold text-zinc-800 mb-1">
                {activeBrand.name} Lineup ({activeBrand.carCount} Models)
              </h3>
              <p className="text-xs text-zinc-500 mb-6 leading-relaxed">
                {activeBrand.name} offers models starting from {activeBrand.startingPrice}. Detailed on-road tax calculations and dealer allotments for this luxury segment are updated on inquiry.
              </p>
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-black text-white rounded-xl text-xs font-bold shadow-subtle">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Zero Telecalling Spam Guaranteed</span>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
