import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  GitCompare, 
  X, 
  ArrowRight, 
  Trash2, 
  Plus, 
  Check, 
  Search,
  Shield,
  CarFront
} from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useCity } from '../context/CityContext';
import { CARS_DATA } from '../data/carsData';

export default function ComparisonDrawer() {
  const { comparedCars, removeFromCompare, addToCompare, clearCompare, isDrawerOpen, setIsDrawerOpen } = useCompare();
  const { calculateCarRange, cityConfig } = useCity();
  const navigate = useNavigate();
  const location = useLocation();

  // State to show the "Add Car" modal
  const [showPickerModal, setShowPickerModal] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');

  // Lock body scroll when modal is open
  useEffect(() => {
    if (showPickerModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showPickerModal]);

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
      setShowPickerModal(false);
    }
  };

  const remainingSlots = Math.max(0, 3 - comparedCars.length);

  return (
    <>
      {/* ========================================================
          ADD CAR SELECTION MODAL (Zero clipping, centered, pristine)
      ======================================================== */}
      {showPickerModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="w-full max-w-2xl bg-white border border-zinc-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-zinc-100 bg-zinc-50/50">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center font-bold shrink-0">
                  <CarFront className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-black">
                    Choose Car to Compare ({comparedCars.length}/3 Selected)
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Select any car from our verified catalog to compare side-by-side
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPickerModal(false)}
                className="p-2 text-zinc-400 hover:text-black rounded-xl hover:bg-zinc-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="p-4 sm:px-5 border-b border-zinc-100">
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  placeholder="Search by brand or car model (e.g. Nexon, Creta, Brezza)..."
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:border-black font-medium"
                  autoFocus
                />
              </div>
            </div>

            {/* Available Cars Grid */}
            <div className="p-4 sm:p-5 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {availableCars.map((car) => {
                  const range = calculateCarRange(car);
                  return (
                    <div
                      key={car.id}
                      onClick={() => handleSelectCarFromPicker(car)}
                      className="flex items-center justify-between p-3 rounded-2xl border border-zinc-200 hover:border-black bg-white hover:bg-zinc-50 transition-all cursor-pointer group shadow-sm hover:shadow"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className="w-16 h-12 bg-zinc-50 border border-zinc-100 rounded-xl p-1 flex items-center justify-center shrink-0">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-bold text-black truncate">{car.name}</p>
                          <p className="text-[11px] text-zinc-500 font-medium truncate">
                            {range.minBreakdown.formattedTotal} on-road ({cityConfig.name.split(' ')[0]})
                          </p>
                          <span className="inline-block mt-0.5 px-2 py-0.5 text-[9px] font-semibold bg-zinc-100 text-zinc-700 rounded-md">
                            {car.fuelTypes?.join(' · ') || 'Petrol'}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="px-3 py-1.5 text-xs font-bold bg-black text-white rounded-xl hover:bg-zinc-800 transition-all shrink-0 ml-2 group-hover:scale-105"
                      >
                        + Add
                      </button>
                    </div>
                  );
                })}

                {availableCars.length === 0 && (
                  <div className="col-span-full py-8 text-center text-xs text-zinc-400">
                    No matching cars found or all cars are already added to your comparison deck.
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-3 sm:p-4 bg-zinc-50 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
              <span>Comparing {comparedCars.length} of 3 maximum cars</span>
              <button
                type="button"
                onClick={() => setShowPickerModal(false)}
                className="px-4 py-1.5 font-bold text-zinc-700 hover:text-black rounded-lg hover:bg-zinc-200 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          BOTTOM FLOATING COMPARISON DECK (Rock-Solid Layout)
      ======================================================== */}
      <div className="fixed bottom-0 inset-x-0 z-40 p-2.5 sm:p-4 pointer-events-none">
        <div className="max-w-5xl mx-auto bg-white/95 backdrop-blur-xl border border-zinc-300 rounded-3xl shadow-2xl p-3 sm:p-3.5 pointer-events-auto transition-all animate-in slide-in-from-bottom-6 duration-200 text-zinc-900">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
            
            {/* Left: Deck Branding & Counter */}
            <div className="flex items-center space-x-2.5 shrink-0 w-full lg:w-auto justify-between lg:justify-start">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold shrink-0">
                  <GitCompare className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-extrabold text-black leading-tight">
                    Comparison Deck ({comparedCars.length}/3)
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-zinc-500 leading-tight">
                    Side-by-side specs, on-road & AI verdict
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsDrawerOpen(false)}
                className="lg:hidden p-1.5 text-zinc-400 hover:text-black rounded-lg"
                title="Minimize drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Center: Car Thumbnails + Explicit "+ Add Car" Slots */}
            <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto scrollbar-none py-1 justify-start lg:justify-center">
              
              {/* Selected Cars */}
              {comparedCars.map((car) => {
                const range = calculateCarRange(car);
                return (
                  <div 
                    key={car.id} 
                    className="flex items-center space-x-2 bg-zinc-50 border border-zinc-200 rounded-2xl p-1.5 sm:p-2 pr-2.5 shrink-0 w-[145px] sm:w-[160px]"
                  >
                    <div className="w-10 h-8 sm:w-11 sm:h-9 bg-white rounded-xl border border-zinc-100 flex items-center justify-center p-0.5 shrink-0">
                      <img 
                        src={car.image} 
                        alt={car.name} 
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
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

              {/* Explicit "+ Add Car" Slots (Guaranteed rigid dimensions, never squished) */}
              {Array.from({ length: remainingSlots }).map((_, idx) => (
                <button 
                  key={`add-slot-${idx}`}
                  type="button"
                  onClick={() => setShowPickerModal(true)}
                  className="shrink-0 w-[130px] sm:w-[145px] h-11 sm:h-12 border border-dashed border-zinc-300 hover:border-black bg-zinc-50/70 hover:bg-zinc-100 rounded-2xl flex items-center justify-center space-x-1.5 text-xs font-bold text-zinc-600 hover:text-black cursor-pointer transition-all shadow-subtle group whitespace-nowrap px-3"
                  title="Click to select another car to compare"
                >
                  <Plus className="w-3.5 h-3.5 text-zinc-500 group-hover:text-black transition-colors shrink-0" />
                  <span className="shrink-0">+ Add Car</span>
                </button>
              ))}

            </div>

            {/* Right: Actions (Clear Trash + Compare Now) */}
            <div className="flex items-center space-x-2 shrink-0 w-full lg:w-auto justify-end">
              <button
                onClick={clearCompare}
                className="p-2 sm:p-2.5 text-zinc-400 hover:text-black hover:bg-zinc-100 rounded-xl transition-colors text-xs font-semibold shrink-0"
                title="Clear all cars"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <button
                onClick={handleCompareClick}
                className="flex-1 lg:flex-none inline-flex items-center justify-center space-x-2 px-5 py-2.5 bg-black text-white hover:bg-zinc-800 rounded-2xl text-xs sm:text-sm font-extrabold transition-all shadow-subtle shrink-0"
              >
                <span>Compare Now ({comparedCars.length}/3)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
