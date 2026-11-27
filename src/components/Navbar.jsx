import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  MapPin, 
  ChevronDown, 
  ShieldCheck, 
  Sparkles, 
  GitCompare, 
  Clock, 
  Menu, 
  X,
  CarFront,
  Zap,
  Tag
} from 'lucide-react';
import { useCity } from '../context/CityContext';
import { useCompare } from '../context/CompareContext';

export default function Navbar() {
  const { selectedCityKey, setSelectedCityKey, citiesList, cityConfig } = useCity();
  const { comparedCars } = useCompare();
  const [isCityOpen, setIsCityOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleCitySelect = (key) => {
    setSelectedCityKey(key);
    setIsCityOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-zinc-200 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Zero Spam Badge */}
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-baseline space-x-1.5 group">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tightest text-black group-hover:opacity-90 transition-opacity">
                AUTOPURE<span className="text-zinc-400">.</span>
              </span>
            </Link>
            <div className="hidden sm:inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-zinc-100 text-zinc-800 border border-zinc-300">
              <ShieldCheck className="w-3 h-3 text-black" />
              <span>ZERO SPAM</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-zinc-600">
            <Link 
              to="/cars" 
              className={`hover:text-black transition-colors duration-150 flex items-center space-x-1.5 ${
                location.pathname === '/cars' ? 'text-black font-extrabold' : ''
              }`}
            >
              <span>New Cars</span>
            </Link>
            
            <Link 
              to="/ai-matchmaker" 
              className={`hover:text-black transition-colors duration-150 flex items-center space-x-1.5 ${
                location.pathname === '/ai-matchmaker' ? 'text-black font-extrabold' : ''
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-black" />
              <span>AI Matchmaker</span>
            </Link>

            <Link 
              to="/compare" 
              className={`hover:text-black transition-colors duration-150 flex items-center space-x-1.5 relative ${
                location.pathname === '/compare' ? 'text-black font-extrabold' : ''
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>Compare</span>
              {comparedCars.length > 0 && (
                <span className="inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-black rounded-full">
                  {comparedCars.length}
                </span>
              )}
            </Link>

            <Link 
              to="/waiting-periods" 
              className={`hover:text-black transition-colors duration-150 flex items-center space-x-1.5 ${
                location.pathname === '/waiting-periods' ? 'text-black font-extrabold' : ''
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Waiting & Deals</span>
            </Link>
          </nav>

          {/* Right Section: City Selector Dropdown */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <button
                onClick={() => setIsCityOpen(!isCityOpen)}
                className="flex items-center space-x-2 px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium bg-zinc-50 hover:bg-zinc-100 text-zinc-900 border border-zinc-200 rounded-xl transition-all shadow-subtle hover:border-zinc-300"
                aria-expanded={isCityOpen}
              >
                <MapPin className="w-3.5 h-3.5 text-black" />
                <span className="truncate font-semibold">{cityConfig.name.split(' ')[0]}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-200 ${isCityOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* City Dropdown Menu */}
              {isCityOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsCityOpen(false)} 
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-zinc-200 rounded-2xl shadow-modal z-50 p-2 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3 py-2 border-b border-zinc-100">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Select City for On-Road Tax</p>
                      <p className="text-xs text-zinc-600 mt-0.5">Calculates RTO, Insurance & Discounts</p>
                    </div>
                    <div className="py-1">
                      {citiesList.map((city) => {
                        const isSelected = city.key === selectedCityKey;
                        return (
                          <button
                            key={city.key}
                            onClick={() => handleCitySelect(city.key)}
                            className={`w-full flex items-center justify-between px-3 py-2.5 text-xs rounded-xl font-medium transition-colors text-left ${
                              isSelected 
                                ? 'bg-black text-white' 
                                : 'text-zinc-800 hover:bg-zinc-100'
                            }`}
                          >
                            <span className="font-semibold">{city.name}</span>
                            <span className={`text-[10px] ${isSelected ? 'text-zinc-300' : 'text-zinc-400'}`}>
                              {city.state}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="p-2 bg-zinc-50 rounded-xl mt-1 border border-zinc-100">
                      <p className="text-[10px] text-zinc-500 leading-tight">
                        🔒 No phone numbers or registration needed to see actual on-road prices.
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-zinc-700 hover:text-black rounded-lg hover:bg-zinc-100"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-4 pt-3 pb-5 space-y-3">
          <div className="flex items-center space-x-2 px-2 py-1 mb-2 bg-zinc-50 rounded-lg text-xs text-zinc-700 border border-zinc-100">
            <ShieldCheck className="w-3.5 h-3.5 text-black" />
            <span>100% Free & Spam-free On-Road Prices</span>
          </div>
          <Link 
            to="/cars"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg"
          >
            New Cars Catalog
          </Link>
          <Link 
            to="/ai-matchmaker"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg"
          >
            <Sparkles className="w-4 h-4 text-black" />
            <span>AI Matchmaker & Chat</span>
          </Link>
          <Link 
            to="/compare"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-between px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg"
          >
            <div className="flex items-center space-x-2">
              <GitCompare className="w-4 h-4 text-black" />
              <span>Compare Cars</span>
            </div>
            {comparedCars.length > 0 && (
              <span className="px-2 py-0.5 text-xs bg-black text-white rounded-full">
                {comparedCars.length} selected
              </span>
            )}
          </Link>
          <Link 
            to="/waiting-periods"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg"
          >
            Real-Time Waiting Periods & Deals
          </Link>
        </div>
      )}
    </header>
  );
}
