import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  GitCompare, 
  X, 
  ArrowRight, 
  Trash2, 
  Plus, 
  Check, 
  ChevronUp, 
  Search,
  Shield
} from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useCity } from '../context/CityContext';
import { CARS_DATA } from '../data/carsData';

export default function ComparisonDrawer() {
  const { comparedCars, removeFromCompare, addToCompare, clearCompare, isDrawerOpen, setIsDrawerOpen } = useCompare();
  const { calculateCarRange, cityConfig } = useCity();
  const navigate = useNavigate();
  const location = useLocation();

  // State to show the "Add Car" picker popover
  const [showPicker, setShowPicker] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');
  const popoverRef = useRef(null);

  // Close picker on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setShowPicker(false);
      }
    }
    if (showPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showPicker]);

  if (comparedCars.length === 0 || !isDrawerOpen || location.pathname === '/compare') return null;

  // Unselected cars available to add
  const availableCars = CARS_DATA.filter(
    (car) => !comparedCars.some((c) => c.id === car.id)
  ).filter((car) => {
    if (!pickerSearch.trim()) return true;
    const q = pickerSearch.toLowerCase();
    return car.name.toLowerCase().includes(q) || car.brand.toLowerCase().includes(q);
  });

  // Build query string e.g. /compare?car1=tata-nexon&car2=hyundai-creta
  const queryParams = new URLSearchParams();
  comparedCars.forEach((c, idx) => {
    queryParams.set(`car${idx + 1}`, c.id);
  });
  const compareUrl = `/compare?${queryParams.toString()}`;

  const handleCompareClick = () => {
    navigate(compareUrl);
  };

  const handleSelectCarFromPicker = (car) => {
    addToCompare(car);
    if (comparedCars.length + 1 >= 3) {
      setShowPicker(false);
    }
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-3 sm:p-5 pointer-events-none">
      <div 
        ref={popoverRef}
        className="max-w-5xl mx-auto bg-white/95 backdrop-blur-xl border border-zinc-300 rounded-3xl shadow-2xl p-3.5 sm:p-4 pointer-events-auto transition-all animate-in slide-in-from-bottom-8 duration-200 text-zinc-900 relative"
      >
        
        {/* ========================================================
            ADD CAR POPOVER / PICKER SHEET (Appears right above dock)
        ======================================================== */}
        {showPicker && (
          <div className="absolute bottom-full left-0 right-0 mb-3 bg-white border border-zinc-300 rounded-3xl p-4 sm:p-5 shadow-2xl animate-in fade-in zoom-in-95 duration-150 z-50">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-100">
              <div className="flex items-center space-x-2">
                <Plus className="w-4 h-4 text-black" />
                <h4 className="text-xs sm:text-sm font-extrabold text-black">
                  Choose a Car to Compare ({comparedCars.length}/3 selected)
                </h4>
              </div>
              <button
                onClick={() => setShowPicker(false)}
                className="p-1.5 text-zinc-400 hover:text-black rounded-lg hover:bg-zinc-100 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Filter Search in Picker */}
            <div className="relative mb-3">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={pickerSearch}
                onChange={(e) => setPickerSearch(e.target.value)}
                placeholder="Search by model or brand..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-black font-medium"
              />
            </div>

            {/* Available Cars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto pr-1">
              {availableCars.map((car) => {
                const range = calculateCarRange(car);
                return (
                  <div
                    key={car.id}
                    onClick={() => handleSelectCarFromPicker(car)}
                    className="flex items-center justify-between p-2.5 rounded-2xl border border-zinc-200 hover:border-black hover:bg-zinc-50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-12 h-9 object-cover rounded-xl border border-zinc-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-black truncate">{car.name}</p>
                        <span className="text-[10px] text-zinc-500 block truncate">
                          {range.minBreakdown.formattedTotal}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="px-2.5 py-1 text-[11px] font-bold bg-black text-white rounded-lg hover:bg-zinc-800 transition-colors shrink-0 ml-2 group-hover:scale-105"
                    >
                      + Add
                    </button>
                  </div>
                );
              })}

              {availableCars.length === 0 && (
                <div className="col-span-full py-4 text-center text-xs text-zinc-400">
                  All available cars are already added to your comparison deck.
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================
            MAIN FLOATING DOCK BAR
        ======================================================== */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Left: Deck Title & Subtitle */}
          <div className="flex items-center space-x-2.5 shrink-0 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold shrink-0">
                <GitCompare className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-black leading-tight">
                  Comparison Deck ({comparedCars.length}/3)
                </p>
                <p className="text-[10px] sm:text-[11px] text-zinc-500 leading-tight">
                  Side-by-side on-road cost & AI verdict
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsDrawerOpen(false)}
              className="md:hidden p-1.5 text-zinc-400 hover:text-black rounded-lg"
              title="Close drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Center: Car Thumbnails + Interactive Add Car Slots */}
          <div className="flex items-center gap-2.5 overflow-x-auto w-full md:w-auto scrollbar-none py-1">
            
            {/* Added Cars List */}
            {comparedCars.map((car) => {
              const range = calculateCarRange(car);
              return (
                <div 
                  key={car.id} 
                  className="flex items-center space-x-2 bg-zinc-50 border border-zinc-200 rounded-2xl p-1.5 sm:p-2 pr-2.5 shrink-0 min-w-[125px] sm:min-w-[140px] max-w-[165px]"
                >
                  <img 
                    src={car.image} 
                    alt={car.name} 
                    className="w-10 h-7 sm:w-11 sm:h-8 object-cover rounded-xl border border-zinc-200 shrink-0"
                  />
                  <div className="text-left min-w-0 flex-1">
                    <p className="text-xs font-bold text-black truncate">{car.name}</p>
                    <p className="text-[10px] text-zinc-500 truncate">{range.minBreakdown.formattedTotal}</p>
                  </div>
                  <button
                    onClick={() => removeFromCompare(car.id)}
                    className="p-1 text-zinc-400 hover:text-black hover:bg-zinc-200 rounded-lg transition-colors shrink-0"
                    title={`Remove ${car.name}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}

            {/* Interactive "+ Add Car" Slots (NEVER SQUISHED) */}
            {Array.from({ length: 3 - comparedCars.length }).map((_, idx) => (
              <button 
                key={`add-${idx}`}
                type="button"
                onClick={() => setShowPicker(true)}
                className="shrink-0 min-w-[105px] sm:min-w-[115px] h-11 sm:h-12 border border-dashed border-zinc-300 hover:border-black bg-zinc-50/60 hover:bg-zinc-100 rounded-2xl flex items-center justify-center space-x-1.5 text-xs font-bold text-zinc-600 hover:text-black cursor-pointer transition-all shadow-subtle group"
                title="Click to select another car to compare"
              >
                <Plus className="w-3.5 h-3.5 text-zinc-500 group-hover:text-black transition-colors" />
                <span>+ Add Car</span>
              </button>
            ))}

          </div>

          {/* Right: Actions (Clear Trash + Compare Now) */}
          <div className="flex items-center space-x-2 shrink-0 w-full md:w-auto justify-end">
            <button
              onClick={clearCompare}
              className="p-2 sm:p-2.5 text-zinc-400 hover:text-black hover:bg-zinc-100 rounded-xl transition-colors text-xs font-semibold shrink-0"
              title="Clear all cars"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <button
              onClick={handleCompareClick}
              className="flex-1 md:flex-none inline-flex items-center justify-center space-x-2 px-5 py-2.5 bg-black text-white hover:bg-zinc-800 rounded-2xl text-xs sm:text-sm font-extrabold transition-all shadow-subtle shrink-0"
            >
              <span>Compare Now ({comparedCars.length}/3)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
