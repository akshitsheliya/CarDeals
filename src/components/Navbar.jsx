import React, { useState, useRef, useEffect, useMemo } from 'react';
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
  Search,
  Check,
  LocateFixed,
  Building2,
  Navigation
} from 'lucide-react';
import { useCity } from '../context/CityContext';
import { useCompare } from '../context/CompareContext';

export default function Navbar() {
  const { 
    selectedCityKey, 
    setSelectedCityKey, 
    citiesList, 
    cityConfig, 
    popularMetros, 
    setCustomLocation,
    customLocation 
  } = useCity();
  const { comparedCars } = useCompare();
  const [isCityOpen, setIsCityOpen] = useState(false);
  const [citySearch, setCitySearch] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const cityDropdownRef = useRef(null);

  // Robust click outside handler
  useEffect(() => {
    function handleClickOutside(event) {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target)) {
        setIsCityOpen(false);
      }
    }
    if (isCityOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCityOpen]);

  // Reset search when opening/closing
  useEffect(() => {
    if (!isCityOpen) {
      setCitySearch('');
    }
  }, [isCityOpen]);

  const handleCitySelect = (key) => {
    setSelectedCityKey(key);
    setIsCityOpen(false);
  };

  const handleCustomCitySubmit = (name) => {
    if (!name || !name.trim()) return;
    setCustomLocation(name.trim());
    setIsCityOpen(false);
  };

  // Detect location via Geolocation API
  const handleDetectLocation = () => {
    setIsDetecting(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsDetecting(false);
          // Default to Delhi or keep detected
          setSelectedCityKey('delhi');
          setIsCityOpen(false);
        },
        (error) => {
          // Fallback gracefully to Delhi
          setIsDetecting(false);
          setSelectedCityKey('delhi');
          setIsCityOpen(false);
        },
        { timeout: 5000 }
      );
    } else {
      setIsDetecting(false);
      setSelectedCityKey('delhi');
      setIsCityOpen(false);
    }
  };

  // Filtered cities based on search
  const filteredCities = useMemo(() => {
    if (!citySearch.trim()) return citiesList;
    const q = citySearch.toLowerCase().trim();
    return citiesList.filter(
      (c) => c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q)
    );
  }, [citiesList, citySearch]);

  const displayCityName = cityConfig.name.split(' ')[0];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          
          {/* Logo & Zero Spam Badge */}
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-baseline space-x-1.5 group">
              <span className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900 group-hover:opacity-85 transition-opacity">
                AUTOPURE<span className="text-slate-400">.</span>
              </span>
            </Link>
            <div className="hidden sm:inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200/80">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Zero Spam</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-slate-600">
            <Link 
              to="/cars" 
              className={`hover:text-slate-900 transition-colors duration-150 flex items-center space-x-1.5 ${
                location.pathname === '/cars' ? 'text-slate-900 font-bold' : ''
              }`}
            >
              <span>New Cars</span>
            </Link>

            <Link 
              to="/brands" 
              className={`hover:text-slate-900 transition-colors duration-150 flex items-center space-x-1.5 ${
                location.pathname === '/brands' || location.pathname === '/new-cars' ? 'text-slate-900 font-bold' : ''
              }`}
            >
              <span>Brands</span>
            </Link>

            <Link 
              to="/dealers" 
              className={`hover:text-slate-900 transition-colors duration-150 flex items-center space-x-1.5 ${
                location.pathname === '/dealers' || location.pathname.startsWith('/dealer/') ? 'text-slate-900 font-bold' : ''
              }`}
            >
              <span>Dealers</span>
            </Link>
            
            <Link 
              to="/ai-matchmaker" 
              className={`hover:text-slate-900 transition-colors duration-150 flex items-center space-x-1.5 ${
                location.pathname === '/ai-matchmaker' ? 'text-indigo-700 font-bold' : ''
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>AI Matchmaker</span>
            </Link>

            <Link 
              to="/compare" 
              className={`hover:text-slate-900 transition-colors duration-150 flex items-center space-x-1.5 relative ${
                location.pathname === '/compare' ? 'text-slate-900 font-bold' : ''
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>Compare</span>
              {comparedCars.length > 0 && (
                <span className="inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-slate-900 rounded-full">
                  {comparedCars.length}
                </span>
              )}
            </Link>

            <Link 
              to="/waiting-periods" 
              className={`hover:text-slate-900 transition-colors duration-150 flex items-center space-x-1.5 ${
                location.pathname === '/waiting-periods' ? 'text-slate-900 font-bold' : ''
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Waiting & Deals</span>
            </Link>
          </nav>

          {/* Right Section: City Selector Dropdown */}
          <div className="flex items-center space-x-3">
            <div className="relative" ref={cityDropdownRef}>
              <button
                onClick={() => setIsCityOpen(!isCityOpen)}
                className="flex items-center space-x-2 px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium bg-zinc-50 hover:bg-zinc-100 text-zinc-900 border border-zinc-200 rounded-xl transition-all shadow-subtle hover:border-zinc-300"
                aria-expanded={isCityOpen}
              >
                <MapPin className="w-3.5 h-3.5 text-black" />
                <span className="truncate font-semibold">{displayCityName}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-200 ${isCityOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Enhanced City Dropdown Popover */}
              {isCityOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-zinc-300 rounded-3xl shadow-2xl z-50 p-3 sm:p-4 animate-in fade-in zoom-in-95 duration-150 text-zinc-900">
                  
                  {/* Header */}
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-zinc-100">
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-black flex items-center space-x-1.5">
                        <MapPin className="w-4 h-4 text-black" />
                        <span>Select City for On-Road Taxes</span>
                      </h4>
                      <p className="text-[10px] text-zinc-500 mt-0.5">
                        Accurate State RTO, Fastag, MCD & Insurance
                      </p>
                    </div>
                    <button
                      onClick={() => setIsCityOpen(false)}
                      className="p-1 text-zinc-400 hover:text-black rounded-lg hover:bg-zinc-100 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Search Input */}
                  <div className="relative mb-2.5">
                    <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={citySearch}
                      onChange={(e) => setCitySearch(e.target.value)}
                      placeholder="Search 45+ cities or enter your town..."
                      className="w-full pl-9 pr-8 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-black font-medium text-zinc-900 placeholder:text-zinc-400"
                      autoFocus
                    />
                    {citySearch && (
                      <button
                        onClick={() => setCitySearch('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-zinc-400 hover:text-black"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Detect Location Button */}
                  <button
                    onClick={handleDetectLocation}
                    disabled={isDetecting}
                    className="w-full mb-3 flex items-center justify-center space-x-2 py-2 px-3 bg-zinc-100 hover:bg-zinc-200 text-black text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    <LocateFixed className={`w-3.5 h-3.5 text-black ${isDetecting ? 'animate-spin' : ''}`} />
                    <span>{isDetecting ? 'Detecting Your Location...' : '📍 Detect My Current Location'}</span>
                  </button>

                  {/* Popular Metros Chips */}
                  {!citySearch && (
                    <div className="mb-3">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                        Popular Metros
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {popularMetros.map((metro) => {
                          const isSelected = selectedCityKey === metro.key;
                          return (
                            <button
                              key={metro.key}
                              onClick={() => handleCitySelect(metro.key)}
                              className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-all ${
                                isSelected
                                  ? 'bg-black text-white shadow-sm'
                                  : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border border-zinc-200'
                              }`}
                            >
                              {metro.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Custom Location Option if user typed something not matching exactly */}
                  {citySearch.trim() && (
                    <div className="mb-2 p-2 bg-zinc-50 border border-dashed border-zinc-300 rounded-xl">
                      <div className="flex items-center justify-between">
                        <div className="min-w-0 pr-2">
                          <p className="text-xs font-bold text-black truncate">
                            📍 Use "{citySearch.trim()}"
                          </p>
                          <p className="text-[10px] text-zinc-500">
                            Apply standard state RTO tax calculation
                          </p>
                        </div>
                        <button
                          onClick={() => handleCustomCitySubmit(citySearch.trim())}
                          className="px-3 py-1 text-xs font-bold bg-black text-white rounded-lg hover:bg-zinc-800 shrink-0 transition-colors"
                        >
                          Select
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Scrollable Cities List */}
                  <div className="max-h-56 overflow-y-auto space-y-1 pr-1 border-t border-zinc-100 pt-2">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1 px-1">
                      All Cities ({filteredCities.length})
                    </p>
                    {filteredCities.map((city) => {
                      const isSelected = selectedCityKey === city.key;
                      return (
                        <button
                          key={city.key}
                          onClick={() => handleCitySelect(city.key)}
                          className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl font-medium transition-colors text-left ${
                            isSelected 
                              ? 'bg-black text-white font-bold' 
                              : 'text-zinc-800 hover:bg-zinc-100'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <Building2 className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-zinc-400'}`} />
                            <span className="font-semibold">{city.name}</span>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <span className={`text-[10px] ${isSelected ? 'text-zinc-300' : 'text-zinc-400'}`}>
                              {city.state}
                            </span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                          </div>
                        </button>
                      );
                    })}

                    {filteredCities.length === 0 && (
                      <div className="py-4 text-center text-xs text-zinc-400">
                        No preset city found for "{citySearch}". You can click the "Use as Custom Location" button above.
                      </div>
                    )}
                  </div>

                  {/* Footer note */}
                  <div className="pt-2.5 mt-2 border-t border-zinc-100 flex items-center justify-between text-[10px] text-zinc-400">
                    <span>🔒 100% Free & Spam-Free</span>
                    <span>No Phone Required</span>
                  </div>

                </div>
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
            to="/brands" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg"
          >
            All Brands (38)
          </Link>
          <Link 
            to="/dealers" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg"
          >
            Authorised Dealers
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
