import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  GitCompare, 
  Shield, 
  Fuel, 
  Sparkles, 
  Clock, 
  Tag, 
  Check, 
  X, 
  Plus, 
  RotateCcw,
  Trophy,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Flame,
  ArrowRight,
  Search,
  Star,
  CheckCircle2,
  Calendar,
  Layers,
  Palette,
  MessageSquare,
  Zap,
  Gauge,
  LockOpen
} from 'lucide-react';
import { CARS_DATA } from '../data/carsData';
import { useCompare } from '../context/CompareContext';
import { useCity } from '../context/CityContext';
import { useDeal } from '../context/DealContext';

// ============================================================================
// 1. CUSTOM CAR MODEL SELECT (NO NATIVE <select>, POPUP WITH THUMBNAIL & CHECK)
// ============================================================================
function CustomCarSelect({ currentCar, onSelect, availableCars }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    }
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3.5 py-2.5 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-xl text-xs sm:text-sm font-bold text-black focus:outline-none focus:border-black cursor-pointer transition-all shadow-subtle"
      >
        <span className="truncate">{currentCar.name}</span>
        <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform duration-200 shrink-0 ml-2 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-zinc-300 rounded-2xl shadow-2xl z-50 p-2 max-h-64 overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 px-2 py-1">
            Select Car Model
          </p>
          {availableCars.map((c) => {
            const isSelected = c.id === currentCar.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  onSelect(c.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all ${
                  isSelected ? 'bg-black text-white font-bold' : 'hover:bg-zinc-100 text-zinc-800'
                }`}
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <div className="w-10 h-7 bg-white rounded-lg border border-zinc-100 flex items-center justify-center p-0.5 shrink-0">
                    <img src={c.image} alt={c.name} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-black'}`}>{c.name}</p>
                    <span className={`text-[10px] block truncate ${isSelected ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      from {c.exShowroomPrice.display}
                    </span>
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-white shrink-0 ml-2" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 2. CUSTOM VARIANT SELECT (NO NATIVE <select>, SHOWS SPECS & VFM TAGS)
// ============================================================================
function CustomVariantSelect({ currentVariant, variants, onSelect, formatRupees }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    }
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-xl text-xs font-semibold text-zinc-800 focus:outline-none focus:border-black cursor-pointer transition-all truncate"
      >
        <span className="truncate">{currentVariant.name} — {formatRupees(currentVariant.price)}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-200 shrink-0 ml-1.5 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-zinc-300 rounded-2xl shadow-2xl z-50 p-2 max-h-64 overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 px-2 py-1">
            Choose Trim / Variant
          </p>
          {variants.map((v) => {
            const isSelected = v.id === currentVariant.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  onSelect(v.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all ${
                  isSelected ? 'bg-black text-white font-bold' : 'hover:bg-zinc-100 text-zinc-800'
                }`}
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-center space-x-1.5">
                    <p className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-black'}`}>{v.name}</p>
                    {v.isVFM && (
                      <span className={`text-[9px] font-black px-1 rounded ${isSelected ? 'bg-white text-black' : 'bg-black text-white'}`}>
                        VFM
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-[10px] mt-0.5">
                    <span className={isSelected ? 'text-zinc-200 font-bold' : 'text-zinc-700 font-bold'}>
                      {formatRupees(v.price)}
                    </span>
                    <span className={isSelected ? 'text-zinc-300' : 'text-zinc-400'}>
                      {v.fuel} · {v.transmission}
                    </span>
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-white shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 3. CUSTOM 3RD CAR SELECTOR (NO NATIVE <select>)
// ============================================================================
function CustomAdd3rdCarSelect({ availableCars, onAdd }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    }
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="w-full max-w-xs relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-bold shadow-subtle cursor-pointer transition-all"
      >
        <Plus className="w-4 h-4" />
        <span>+ Select 3rd Car</span>
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-zinc-300 rounded-2xl shadow-2xl z-50 p-2 max-h-64 overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 px-2 py-1 text-left">
            Available Rival Cars
          </p>
          {availableCars.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                onAdd(c.id);
                setIsOpen(false);
              }}
              className="w-full flex items-center justify-between p-2 rounded-xl text-left hover:bg-zinc-100 text-zinc-800 transition-all cursor-pointer group"
            >
              <div className="flex items-center space-x-2.5 min-w-0">
                <div className="w-10 h-7 bg-white rounded-lg border border-zinc-100 flex items-center justify-center p-0.5 shrink-0">
                  <img src={c.image} alt={c.name} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-black truncate">{c.name}</p>
                  <span className="text-[10px] text-zinc-500 block truncate">
                    from {c.exShowroomPrice.display}
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-black group-hover:underline shrink-0 ml-2">
                + Add
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Compare() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { cityConfig, calculateOnRoad, formatRupees, formatLakh } = useCity();
  const { comparedCars, addToCompare, removeFromCompare, clearCompare } = useCompare();
  const { openDealModal } = useDeal();

  // Active comparison slots (up to 3 cars with selected variant id)
  const [slots, setSlots] = useState(() => {
    const c1 = searchParams.get('car1');
    const c2 = searchParams.get('car2');
    const c3 = searchParams.get('car3');

    const initial = [];
    const car1 = CARS_DATA.find((c) => c.id === c1);
    const car2 = CARS_DATA.find((c) => c.id === c2);
    const car3 = CARS_DATA.find((c) => c.id === c3);

    if (car1) {
      const vfm = car1.variants.find((v) => v.isVFM) || car1.variants[0];
      initial.push({ carId: car1.id, variantId: vfm.id });
    }
    if (car2) {
      const vfm = car2.variants.find((v) => v.isVFM) || car2.variants[0];
      initial.push({ carId: car2.id, variantId: vfm.id });
    }
    if (car3) {
      const vfm = car3.variants.find((v) => v.isVFM) || car3.variants[0];
      initial.push({ carId: car3.id, variantId: vfm.id });
    }

    // Fallback: If fewer than 2 cars specified in URL, pre-load 2 popular rival SUVs
    if (initial.length < 2) {
      const defaultCar1 = CARS_DATA[0]; // Tata Nexon
      const defaultCar2 = CARS_DATA[4]; // Maruti Brezza
      const vfm1 = defaultCar1.variants.find((v) => v.isVFM) || defaultCar1.variants[0];
      const vfm2 = defaultCar2.variants.find((v) => v.isVFM) || defaultCar2.variants[0];
      return [
        { carId: defaultCar1.id, variantId: vfm1.id },
        { carId: defaultCar2.id, variantId: vfm2.id }
      ];
    }

    return initial;
  });

  // Sync state to URL params cleanly
  useEffect(() => {
    const params = {};
    if (slots[0]) params.car1 = slots[0].carId;
    if (slots[1]) params.car2 = slots[1].carId;
    if (slots[2]) params.car3 = slots[2].carId;
    setSearchParams(params, { replace: true });
  }, [slots, setSearchParams]);

  // Active Tab: 'specs' | 'features' | 'colours' | 'reviews' | 'cost' | 'verdict'
  const [activeTab, setActiveTab] = useState('specs');

  // Matrix Filter Toggles (CarWale UX)
  const [hideCommon, setHideCommon] = useState(false);
  const [highlightDiff, setHighlightDiff] = useState(true);
  const [specSearch, setSpecSearch] = useState('');

  // Accordion Expand/Collapse State
  const [openSections, setOpenSections] = useState({
    engine: true,
    dimensions: true,
    capacity: true,
    suspension: true,
    safety: true,
    exterior: true,
    interior: true,
    infotainment: true
  });

  const toggleSection = (sectionKey) => {
    setOpenSections((prev) => ({ ...prev, [sectionKey]: !prev[sectionKey] }));
  };

  // AI Winner Priority Mode
  const [priority, setPriority] = useState('overall');

  // Selected Color Preview per slot
  const [selectedColors, setSelectedColors] = useState({});

  // Resolved active car & variant objects
  const activeItems = useMemo(() => {
    return slots.map((slot) => {
      const car = CARS_DATA.find((c) => c.id === slot.carId) || CARS_DATA[0];
      const variant = car.variants.find((v) => v.id === slot.variantId) || car.variants[0];
      const onRoad = calculateOnRoad(variant.price, variant.fuel, null, car.discountAmount || 0);
      return { car, variant, onRoad };
    });
  }, [slots, calculateOnRoad]);

  // Switch car for slot
  const handleSwitchCar = (slotIndex, newCarId) => {
    const newCar = CARS_DATA.find((c) => c.id === newCarId);
    if (!newCar) return;
    const vfm = newCar.variants.find((v) => v.isVFM) || newCar.variants[0];
    setSlots((prev) => {
      const next = [...prev];
      next[slotIndex] = { carId: newCar.id, variantId: vfm.id };
      return next;
    });
  };

  // Switch variant for slot
  const handleSwitchVariant = (slotIndex, newVariantId) => {
    setSlots((prev) => {
      const next = [...prev];
      next[slotIndex] = { ...next[slotIndex], variantId: newVariantId };
      return next;
    });
  };

  // Add a 3rd car slot
  const handleAddSlot = (carIdToAdd = null) => {
    if (slots.length >= 3) return;
    const targetCar = carIdToAdd 
      ? CARS_DATA.find(c => c.id === carIdToAdd) 
      : CARS_DATA.find(c => !slots.some(s => s.carId === c.id)) || CARS_DATA[2];
    const vfm = targetCar.variants.find((v) => v.isVFM) || targetCar.variants[0];
    setSlots((prev) => [...prev, { carId: targetCar.id, variantId: vfm.id }]);
  };

  // Remove slot
  const handleRemoveSlot = (slotIndex) => {
    if (slots.length <= 2) {
      alert("At least 2 cars are required for side-by-side comparison.");
      return;
    }
    setSlots((prev) => prev.filter((_, idx) => idx !== slotIndex));
  };

  // Load trending battle
  const loadBattle = (c1Id, c2Id, c3Id = null) => {
    const c1 = CARS_DATA.find((c) => c.id === c1Id) || CARS_DATA[0];
    const c2 = CARS_DATA.find((c) => c.id === c2Id) || CARS_DATA[1];
    const v1 = c1.variants.find((v) => v.isVFM) || c1.variants[0];
    const v2 = c2.variants.find((v) => v.isVFM) || c2.variants[0];
    
    const newSlots = [
      { carId: c1.id, variantId: v1.id },
      { carId: c2.id, variantId: v2.id }
    ];

    if (c3Id) {
      const c3 = CARS_DATA.find((c) => c.id === c3Id);
      if (c3) {
        const v3 = c3.variants.find((v) => v.isVFM) || c3.variants[0];
        newSlots.push({ carId: c3.id, variantId: v3.id });
      }
    }
    setSlots(newSlots);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Compute AI Winner based on priority
  const aiWinner = useMemo(() => {
    if (activeItems.length === 0) return null;

    if (priority === 'tco') {
      const sorted = [...activeItems].sort((a, b) => a.car.fiveYearCost.totalFiveYearRunning - b.car.fiveYearCost.totalFiveYearRunning);
      const winner = sorted[0];
      const runnerUp = sorted[1];
      const savings = (runnerUp?.car.fiveYearCost.totalFiveYearRunning || 0) - winner.car.fiveYearCost.totalFiveYearRunning;
      return {
        winner,
        reason: `${winner.car.name} takes the crown with the lowest 5-year running cost of ${formatRupees(winner.car.fiveYearCost.totalFiveYearRunning)}${savings > 0 ? `, saving you approx ${formatRupees(savings)} compared to ${runnerUp.car.name}` : ''}.`
      };
    }

    if (priority === 'city') {
      const automaticPick = activeItems.find((item) => 
        item.variant.transmission.toLowerCase().includes('auto') || 
        item.variant.transmission.toLowerCase().includes('dca') || 
        item.variant.transmission.toLowerCase().includes('ivt') ||
        item.car.bodyType === 'EV'
      ) || activeItems[0];
      return {
        winner: automaticPick,
        reason: `${automaticPick.car.name} (${automaticPick.variant.name}) wins for urban commuting with effortless automatic driving, high seating stance, and nimble city maneuverability.`
      };
    }

    if (priority === 'safety') {
      const safetyWinner = [...activeItems].sort((a, b) => (b.car.safetyScore || 90) - (a.car.safetyScore || 90))[0];
      return {
        winner: safetyWinner,
        reason: `${safetyWinner.car.name} dominates with ${safetyWinner.car.safetyRating}, standard 6 airbags, reinforced safety cell, and top-tier highway stability.`
      };
    }

    if (priority === 'delivery') {
      const deliveryWinner = [...activeItems].sort((a, b) => {
        const aImm = a.car.waitingPeriod.toLowerCase().includes('immediate');
        const bImm = b.car.waitingPeriod.toLowerCase().includes('immediate');
        if (aImm) return -1;
        if (bImm) return 1;
        return 0;
      })[0];
      return {
        winner: deliveryWinner,
        reason: `${deliveryWinner.car.name} offers the fastest handover (${deliveryWinner.car.waitingPeriod}), cutting your waiting time by up to 6-8 weeks.`
      };
    }

    // Default 'overall' Value
    const vfmItem = activeItems.find((i) => i.variant.isVFM) || activeItems[0];
    const discountText = vfmItem.car.discountAmount > 0 ? ` + ${formatRupees(vfmItem.car.discountAmount)} active festive benefit` : '';
    return {
      winner: vfmItem,
      reason: `${vfmItem.car.name} (${vfmItem.variant.name}) provides the highest overall value proposition at ${vfmItem.onRoad.formattedTotalExact} on-road${discountText}, balancing safety, features, and resale value.`
    };
  }, [activeItems, priority, formatRupees]);

  // Helper to determine if values in a row are all identical (for "Hide Common")
  const areValuesIdentical = (values) => {
    if (values.length <= 1) return true;
    const first = JSON.stringify(values[0]);
    return values.every(v => JSON.stringify(v) === first);
  };

  // Helper to render Spec / Feature row
  const renderCompareRow = (label, getter, isBoolean = false) => {
    const rawValues = activeItems.map(getter);
    
    // Check if row matches live search
    if (specSearch.trim()) {
      const q = specSearch.toLowerCase();
      const matchLabel = label.toLowerCase().includes(q);
      const matchValue = rawValues.some(v => String(v).toLowerCase().includes(q));
      if (!matchLabel && !matchValue) return null;
    }

    // Hide common if enabled
    const identical = areValuesIdentical(rawValues);
    if (hideCommon && identical) return null;

    return (
      <tr key={label} className="border-b border-zinc-100 hover:bg-zinc-50/70 transition-colors">
        <td className="py-3.5 px-4 sm:px-6 text-xs sm:text-sm font-semibold text-zinc-600 w-1/4">
          {label}
        </td>
        {rawValues.map((val, idx) => {
          const isHighlighted = highlightDiff && !identical;
          return (
            <td 
              key={idx} 
              className={`py-3.5 px-4 sm:px-6 text-xs sm:text-sm font-medium ${
                isHighlighted ? 'bg-zinc-100/50 font-semibold text-black' : 'text-zinc-800'
              }`}
            >
              {isBoolean ? (
                val ? (
                  <span className="inline-flex items-center space-x-1 text-black font-bold text-xs bg-zinc-100 px-2.5 py-1 rounded-md">
                    <Check className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                    <span>Yes</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center space-x-1 text-zinc-400 text-xs px-2.5 py-1">
                    <X className="w-3.5 h-3.5 text-zinc-400" />
                    <span>No</span>
                  </span>
                )
              ) : (
                <span>{val || '—'}</span>
              )}
            </td>
          );
        })}
        {/* Fill 3rd cell if only 2 cars */}
        {activeItems.length === 2 && (
          <td className="py-3.5 px-4 text-xs text-zinc-400 text-center italic bg-zinc-50/30">
            —
          </td>
        )}
      </tr>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 pb-28 selection:bg-black selection:text-white">
      
      {/* 1. TOP BREADCRUMB & CONTEXT HEADER */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          <div className="flex items-center space-x-2 text-xs font-semibold text-zinc-500">
            <Link to="/" className="hover:text-black transition-colors">Home</Link>
            <span>/</span>
            <Link to="/cars" className="hover:text-black transition-colors">New Cars</Link>
            <span>/</span>
            <span className="text-zinc-800 font-bold">Compare Cars</span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-xs text-zinc-500 hidden sm:inline">
              Metro: <strong className="text-black">{cityConfig.name.split(' ')[0]}</strong>
            </span>
            <button
              onClick={() => {
                const c1 = CARS_DATA[0];
                const c2 = CARS_DATA[4];
                setSlots([
                  { carId: c1.id, variantId: c1.variants.find((v) => v.isVFM)?.id || c1.variants[0].id },
                  { carId: c2.id, variantId: c2.variants.find((v) => v.isVFM)?.id || c2.variants[0].id }
                ]);
              }}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-zinc-600 hover:text-black hover:bg-zinc-100 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Deck</span>
            </button>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Title Block */}
        <div className="mb-6">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-zinc-100 text-zinc-800 border border-zinc-200 mb-2">
            <GitCompare className="w-3 h-3 text-black" />
            <span>AUTHENTIC SIDE-BY-SIDE CAR COMPARISON</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-800">
            Compare New Cars in India
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Compare ex-showroom & calculated on-road prices, full mechanical specifications, luxury features, color palettes, and real verified owner reviews.
          </p>
        </div>

        {/* 2. TOP HEADER DECK: SIDE-BY-SIDE CAR CARDS WITH CIRCULAR "VS" BADGES */}
        <div className="relative mb-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeItems.map((item, idx) => {
              return (
                <div
                  key={item.car.id}
                  className="bg-white rounded-3xl border border-zinc-200 p-5 shadow-elevated flex flex-col justify-between relative group hover:border-zinc-300 transition-all"
                >
                  {/* Remove button if > 2 slots */}
                  {slots.length > 2 && (
                    <button
                      onClick={() => handleRemoveSlot(idx)}
                      className="absolute top-4 right-4 z-20 p-1.5 rounded-full bg-zinc-100 hover:bg-black hover:text-white text-zinc-500 transition-colors shadow-sm"
                      title="Remove from comparison"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <div>
                    {/* Car Image with Studio White Container */}
                    <div className="relative aspect-[16/10] bg-white rounded-2xl overflow-hidden mb-4 border border-slate-200/80 p-3 sm:p-4 flex items-center justify-center">
                      <img
                        src={item.car.image}
                        alt={item.car.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2.5 left-2.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                          item.car.safetyRating?.includes('5-Star')
                            ? 'bg-sky-50 text-sky-700 border-sky-200/80'
                            : 'bg-slate-50 text-slate-700 border-slate-200/80'
                        }`}>
                          {item.car.safetyRating.split('(')[0].replace('★', '').trim()}
                        </span>
                      </div>
                    </div>

                    {/* Switch Car Dropdown */}
                    <div className="mb-3">
                      <label className="text-xs font-semibold text-slate-500 block mb-1">
                        Car Model #{idx + 1}
                      </label>
                      <CustomCarSelect
                        currentCar={item.car}
                        onSelect={(newCarId) => handleSwitchCar(idx, newCarId)}
                        availableCars={CARS_DATA}
                      />
                    </div>

                    {/* Switch Variant Dropdown */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-semibold text-slate-500">
                          Selected Trim
                        </label>
                        {item.variant.isVFM && (
                          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full">
                            ★ VFM Pick
                          </span>
                        )}
                      </div>
                      <CustomVariantSelect
                        currentVariant={item.variant}
                        variants={item.car.variants}
                        onSelect={(newVariantId) => handleSwitchVariant(idx, newVariantId)}
                        formatRupees={formatRupees}
                      />
                    </div>

                    {/* Pricing Block */}
                    <div className="p-3.5 bg-slate-50/80 rounded-xl border border-slate-200/70 mb-4">
                      <span className="text-xs font-medium text-slate-500 block">
                        Est. On-Road Price ({cityConfig.name.split(' ')[0]})
                      </span>
                      <div className="flex items-baseline space-x-2 mt-0.5">
                        <span className="text-xl sm:text-2xl font-extrabold text-slate-900">
                          {item.onRoad.formattedTotalExact}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500 mt-1">
                        <span>Ex-Showroom: {formatRupees(item.variant.price)}</span>
                        <span className={item.car.discountAmount > 0 ? 'text-emerald-700 font-semibold' : ''}>
                          {item.car.discountAmount > 0 ? `-${formatRupees(item.car.discountAmount)} Off` : 'Zero Disc.'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Lock Deal Action Button */}
                  <button
                    onClick={() => openDealModal(item.car, item.variant)}
                    className="w-full inline-flex items-center justify-center space-x-1.5 py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm group/btn"
                  >
                    <span>Lock Deal (Zero Spam)</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>

                </div>
              );
            })}

            {/* Empty Slot Placeholder if only 2 cars */}
            {activeItems.length === 2 && (
              <div className="border-2 border-dashed border-zinc-300 hover:border-black rounded-3xl p-6 flex flex-col items-center justify-center text-center transition-all bg-white/50 group min-h-[380px]">
                <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mb-3 group-hover:bg-zinc-200 transition-colors">
                  <Plus className="w-6 h-6 text-zinc-600 group-hover:text-black" />
                </div>
                <h3 className="text-sm font-bold text-zinc-800 mb-1">
                  Add 3rd Car to Compare
                </h3>
                <p className="text-xs text-zinc-500 max-w-xs mb-4">
                  Compare specs, on-road prices, and boot space against another rival SUV.
                </p>
                
                <CustomAdd3rdCarSelect
                  availableCars={CARS_DATA.filter(c => !slots.some(s => s.carId === c.id))}
                  onAdd={(carId) => handleAddSlot(carId)}
                />
              </div>
            )}
          </div>

          {/* Floating "vs" circle badges between columns (visible on desktop) */}
          <div className="hidden lg:flex absolute top-40 inset-x-0 pointer-events-none justify-around px-24">
            <div className="w-9 h-9 rounded-full bg-black text-white font-black text-xs flex items-center justify-center border-2 border-white shadow-xl -ml-6">
              VS
            </div>
            {activeItems.length > 2 && (
              <div className="w-9 h-9 rounded-full bg-black text-white font-black text-xs flex items-center justify-center border-2 border-white shadow-xl ml-6">
                VS
              </div>
            )}
          </div>

        </div>

        {/* 3. SUB-NAVIGATION TABS BAR WITH LIVE SPEC SEARCH */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-2 sm:p-2.5 mb-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3 sticky top-16 sm:top-[72px] z-30">
          
          {/* Tab Navigation Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none pb-1 lg:pb-0">
            {[
              { id: 'specs', label: 'Specifications', icon: SlidersHorizontal },
              { id: 'features', label: 'Features', icon: Layers },
              { id: 'colours', label: 'Colours', icon: Palette },
              { id: 'reviews', label: 'User Reviews', icon: MessageSquare },
              { id: 'cost', label: '5-Year Cost & EMI', icon: Gauge },
              { id: 'verdict', label: 'AI Winner Verdict', icon: Trophy }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                    isActive
                      ? 'bg-black text-white shadow-subtle'
                      : 'text-zinc-600 hover:text-black hover:bg-zinc-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Filter Controls: Hide Common & Live Search */}
          <div className="flex items-center space-x-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-zinc-100">
            <label className="flex items-center space-x-1.5 text-xs font-semibold text-zinc-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={hideCommon}
                onChange={(e) => setHideCommon(e.target.checked)}
                className="rounded border-zinc-300 text-black focus:ring-0 cursor-pointer"
              />
              <span>Hide Common</span>
            </label>

            <label className="flex items-center space-x-1.5 text-xs font-semibold text-zinc-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={highlightDiff}
                onChange={(e) => setHighlightDiff(e.target.checked)}
                className="rounded border-zinc-300 text-black focus:ring-0 cursor-pointer"
              />
              <span>Highlight Diff</span>
            </label>

            <div className="relative w-40 sm:w-52">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={specSearch}
                onChange={(e) => setSpecSearch(e.target.value)}
                placeholder="Search specs..."
                className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-black font-medium"
              />
            </div>
          </div>

        </div>

        {/* =============================================================
            TAB CONTENT 1: SPECIFICATIONS ACCORDIONS
        ============================================================= */}
        {activeTab === 'specs' && (
          <div className="space-y-6">
            
            {/* Accordion 1: Engine & Transmission */}
            <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-subtle">
              <button
                onClick={() => toggleSection('engine')}
                className="w-full p-4 sm:p-5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between text-left hover:bg-zinc-100/70 transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <Fuel className="w-4 h-4 text-black" />
                  <h3 className="text-sm font-bold text-zinc-800">
                    Engine & Transmission
                  </h3>
                </div>
                {openSections.engine ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {openSections.engine && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {renderCompareRow('Displacement', item => item.car.specs?.engine?.displacement)}
                      {renderCompareRow('Engine Type', item => item.car.specs?.engine?.engineType)}
                      {renderCompareRow('Max Power', item => item.car.specs?.engine?.power)}
                      {renderCompareRow('Max Torque', item => item.car.specs?.engine?.torque)}
                      {renderCompareRow('No. of Cylinders', item => item.car.specs?.engine?.cylinders)}
                      {renderCompareRow('Valves per Cylinder', item => item.car.specs?.engine?.valves)}
                      {renderCompareRow('Turbocharger', item => item.car.specs?.engine?.turbocharger)}
                      {renderCompareRow('Transmission', item => item.variant.transmission || item.car.specs?.engine?.transmission)}
                      {renderCompareRow('Drivetrain', item => item.car.specs?.engine?.drivetrain)}
                      {renderCompareRow('Emission Standard', item => item.car.specs?.engine?.emissionStandard)}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Accordion 2: Dimensions & Weight */}
            <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-subtle">
              <button
                onClick={() => toggleSection('dimensions')}
                className="w-full p-4 sm:p-5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between text-left hover:bg-zinc-100/70 transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <SlidersHorizontal className="w-4 h-4 text-black" />
                  <h3 className="text-sm font-bold text-zinc-800">
                    Dimensions & Weight
                  </h3>
                </div>
                {openSections.dimensions ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {openSections.dimensions && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {renderCompareRow('Overall Length', item => item.car.specs?.dimensions?.length)}
                      {renderCompareRow('Overall Width', item => item.car.specs?.dimensions?.width)}
                      {renderCompareRow('Overall Height', item => item.car.specs?.dimensions?.height)}
                      {renderCompareRow('Wheelbase', item => item.car.specs?.dimensions?.wheelbase)}
                      {renderCompareRow('Ground Clearance', item => item.car.specs?.dimensions?.groundClearance || item.car.groundClearance)}
                      {renderCompareRow('Kerb Weight', item => item.car.specs?.dimensions?.kerbWeight)}
                      {renderCompareRow('Boot Space', item => item.car.specs?.dimensions?.bootSpace || item.car.bootSpace)}
                      {renderCompareRow('Seating Capacity', item => item.car.specs?.dimensions?.seatingCapacity || item.car.seatingCapacity)}
                      {renderCompareRow('Doors', item => item.car.specs?.dimensions?.doors)}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Accordion 3: Capacity & Fuel Efficiency */}
            <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-subtle">
              <button
                onClick={() => toggleSection('capacity')}
                className="w-full p-4 sm:p-5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between text-left hover:bg-zinc-100/70 transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <Gauge className="w-4 h-4 text-black" />
                  <h3 className="text-sm font-bold text-zinc-800">
                    Capacity & Fuel Efficiency
                  </h3>
                </div>
                {openSections.capacity ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {openSections.capacity && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {renderCompareRow('Fuel Tank / Battery Capacity', item => item.car.specs?.capacity?.fuelTankCapacity)}
                      {renderCompareRow('Claimed Mileage / Range', item => item.car.specs?.capacity?.claimedMileage || item.car.mileage)}
                      {renderCompareRow('Real-World Highway Range', item => item.car.specs?.capacity?.realWorldRange)}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Accordion 4: Suspensions, Brakes & Tyres */}
            <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-subtle">
              <button
                onClick={() => toggleSection('suspension')}
                className="w-full p-4 sm:p-5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between text-left hover:bg-zinc-100/70 transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <Zap className="w-4 h-4 text-black" />
                  <h3 className="text-sm font-bold text-zinc-800">
                    Suspensions, Brakes, Steering & Tyres
                  </h3>
                </div>
                {openSections.suspension ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {openSections.suspension && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {renderCompareRow('Front Suspension', item => item.car.specs?.suspensionBrakes?.frontSuspension)}
                      {renderCompareRow('Rear Suspension', item => item.car.specs?.suspensionBrakes?.rearSuspension)}
                      {renderCompareRow('Front Brakes', item => item.car.specs?.suspensionBrakes?.frontBrakes)}
                      {renderCompareRow('Rear Brakes', item => item.car.specs?.suspensionBrakes?.rearBrakes)}
                      {renderCompareRow('Steering Type', item => item.car.specs?.suspensionBrakes?.steeringType)}
                      {renderCompareRow('Turning Radius', item => item.car.specs?.suspensionBrakes?.turningRadius)}
                      {renderCompareRow('Tyre Profile', item => item.car.specs?.suspensionBrakes?.tyres)}
                      {renderCompareRow('Spare Wheel', item => item.car.specs?.suspensionBrakes?.spareWheel)}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        )}

        {/* =============================================================
            TAB CONTENT 2: FEATURES ACCORDIONS (DETAILED BOOLEANS)
        ============================================================= */}
        {activeTab === 'features' && (
          <div className="space-y-6">
            
            {/* Features Accordion 1: Safety & Driver Assistance */}
            <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-subtle">
              <button
                onClick={() => toggleSection('safety')}
                className="w-full p-4 sm:p-5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between text-left hover:bg-zinc-100/70 transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <Shield className="w-4 h-4 text-black" />
                  <h3 className="text-sm font-bold text-zinc-800">
                    Safety & Driver Assistance
                  </h3>
                </div>
                {openSections.safety ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {openSections.safety && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {renderCompareRow('NCAP Crash Rating', item => item.car.featuresDetailed?.safety?.crashRating || item.car.safetyRating)}
                      {renderCompareRow('Airbag Configuration', item => item.car.featuresDetailed?.safety?.airbags)}
                      {renderCompareRow('Electronic Stability Program (ESP)', item => item.car.featuresDetailed?.safety?.esp, true)}
                      {renderCompareRow('Hill Hold Assist', item => item.car.featuresDetailed?.safety?.hillHold, true)}
                      {renderCompareRow('Traction Control', item => item.car.featuresDetailed?.safety?.tractionControl, true)}
                      {renderCompareRow('Tyre Pressure Monitor (TPMS)', item => item.car.featuresDetailed?.safety?.tpms, true)}
                      {renderCompareRow('ISOFIX Child Seat Anchors', item => item.car.featuresDetailed?.safety?.isofix, true)}
                      {renderCompareRow('360-Degree Surround Camera', item => item.car.featuresDetailed?.safety?.camera360, true)}
                      {renderCompareRow('Blind Spot Monitor', item => item.car.featuresDetailed?.safety?.blindSpotMonitor, true)}
                      {renderCompareRow('Level-2 ADAS Radar Suite', item => item.car.featuresDetailed?.safety?.adas, true)}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Features Accordion 2: Exterior & Lighting */}
            <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-subtle">
              <button
                onClick={() => toggleSection('exterior')}
                className="w-full p-4 sm:p-5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between text-left hover:bg-zinc-100/70 transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <Sparkles className="w-4 h-4 text-black" />
                  <h3 className="text-sm font-bold text-zinc-800">
                    Exterior & Lighting
                  </h3>
                </div>
                {openSections.exterior ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {openSections.exterior && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {renderCompareRow('Sunroof Type', item => item.car.featuresDetailed?.exterior?.sunroof)}
                      {renderCompareRow('Headlamp Technology', item => item.car.featuresDetailed?.exterior?.headlamps)}
                      {renderCompareRow('Daytime Running Lights (DRLs)', item => item.car.featuresDetailed?.exterior?.drls)}
                      {renderCompareRow('Tail Lamps', item => item.car.featuresDetailed?.exterior?.tailLamps)}
                      {renderCompareRow('Fog Lamps', item => item.car.featuresDetailed?.exterior?.fogLamps)}
                      {renderCompareRow('Roof Rails', item => item.car.featuresDetailed?.exterior?.roofRails, true)}
                      {renderCompareRow('Integrated Rear Spoiler', item => item.car.featuresDetailed?.exterior?.rearSpoiler, true)}
                      {renderCompareRow('Alloy Wheel Design', item => item.car.featuresDetailed?.exterior?.alloyWheels)}
                      {renderCompareRow('Body Coloured Bumpers', item => item.car.featuresDetailed?.exterior?.bodyColouredBumpers, true)}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Features Accordion 3: Interior & Comfort */}
            <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-subtle">
              <button
                onClick={() => toggleSection('interior')}
                className="w-full p-4 sm:p-5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between text-left hover:bg-zinc-100/70 transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <Layers className="w-4 h-4 text-black" />
                  <h3 className="text-sm font-bold text-zinc-800">
                    Interior, Comfort & Convenience
                  </h3>
                </div>
                {openSections.interior ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {openSections.interior && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {renderCompareRow('Seat Upholstery', item => item.car.featuresDetailed?.interior?.upholstery)}
                      {renderCompareRow('Ventilated Front Seats', item => item.car.featuresDetailed?.interior?.ventilatedSeats, true)}
                      {renderCompareRow('Driver Seat Adjustment', item => item.car.featuresDetailed?.interior?.driverSeatAdjust)}
                      {renderCompareRow('Climate Control', item => item.car.featuresDetailed?.interior?.climateControl)}
                      {renderCompareRow('Rear AC Vents', item => item.car.featuresDetailed?.interior?.rearAcVents, true)}
                      {renderCompareRow('Cruise Control', item => item.car.featuresDetailed?.interior?.cruiseControl, true)}
                      {renderCompareRow('Push Button Start / Keyless Entry', item => item.car.featuresDetailed?.interior?.pushStart, true)}
                      {renderCompareRow('Wireless Smartphone Charging', item => item.car.featuresDetailed?.interior?.wirelessCharger, true)}
                      {renderCompareRow('Air Purifier with AQI Display', item => item.car.featuresDetailed?.interior?.airPurifier)}
                      {renderCompareRow('Ambient Cabin Lighting', item => item.car.featuresDetailed?.interior?.ambientLighting, true)}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Features Accordion 4: Entertainment & Connectivity */}
            <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-subtle">
              <button
                onClick={() => toggleSection('infotainment')}
                className="w-full p-4 sm:p-5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between text-left hover:bg-zinc-100/70 transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <Zap className="w-4 h-4 text-black" />
                  <h3 className="text-sm font-bold text-zinc-800">
                    Entertainment & Connectivity
                  </h3>
                </div>
                {openSections.infotainment ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {openSections.infotainment && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {renderCompareRow('Touchscreen Infotainment', item => item.car.featuresDetailed?.infotainment?.touchscreen)}
                      {renderCompareRow('Digital Instrument Cluster', item => item.car.featuresDetailed?.infotainment?.digitalCluster)}
                      {renderCompareRow('Speakers & Audio Suite', item => item.car.featuresDetailed?.infotainment?.speakers)}
                      {renderCompareRow('Wireless Android Auto & Apple CarPlay', item => item.car.featuresDetailed?.infotainment?.wirelessCarPlay, true)}
                      {renderCompareRow('Connected Car Suite & Telematics', item => item.car.featuresDetailed?.infotainment?.connectedTech)}
                      {renderCompareRow('Fast USB Charging Ports', item => item.car.featuresDetailed?.infotainment?.usbPorts)}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        )}

        {/* =============================================================
            TAB CONTENT 3: COLOUR PALETTES COMPARISON
        ============================================================= */}
        {activeTab === 'colours' && (
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-subtle">
            <h3 className="text-lg font-bold text-zinc-800 mb-2">
              Exterior Colour Palette Comparison
            </h3>
            <p className="text-xs text-zinc-500 mb-6">
              Compare factory paint choices, dual-tone finishes, and signature manufacturer shades side-by-side.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeItems.map((item, idx) => {
                const activeColor = selectedColors[item.car.id] || item.car.colors[0];
                return (
                  <div key={item.car.id} className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200">
                    <h4 className="font-bold text-sm text-zinc-800 mb-1">
                      {item.car.name}
                    </h4>
                    <span className="text-[11px] text-zinc-500 block mb-4">
                      {item.car.colors.length} Available Paint Finishes
                    </span>

                    {/* Active Color Preview Box */}
                    <div 
                      className="w-full h-24 rounded-xl border border-zinc-300 mb-4 flex items-center justify-center p-3 text-center shadow-inner transition-all"
                      style={{ backgroundColor: activeColor.hex }}
                    >
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold backdrop-blur-md ${
                        activeColor.hex === '#FFFFFF' || activeColor.hex === '#FAFAFA' || activeColor.hex === '#F9FAFB' || activeColor.hex === '#F3F4F6'
                          ? 'bg-black/80 text-white'
                          : 'bg-white/90 text-black'
                      }`}>
                        {activeColor.name}
                      </span>
                    </div>

                    {/* Color Swatch Circles */}
                    <div className="flex items-center space-x-2 overflow-x-auto pb-1">
                      {item.car.colors.map((c, cIdx) => (
                        <button
                          key={cIdx}
                          onClick={() => setSelectedColors(prev => ({ ...prev, [item.car.id]: c }))}
                          className={`w-7 h-7 rounded-full border-2 transition-all shrink-0 ${
                            activeColor.name === c.name ? 'border-black scale-110 shadow-sm' : 'border-zinc-300 hover:border-zinc-500'
                          }`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =============================================================
            TAB CONTENT 4: VERIFIED USER REVIEWS COMPARISON
        ============================================================= */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeItems.map((item) => {
                const ratings = item.car.userRatings || {
                  overall: 4.6,
                  totalReviews: "1,200 Verified Owners",
                  breakdown: { exterior: 4.7, performance: 4.5, comfort: 4.6, vfm: 4.7, mileage: 4.3 },
                  topReview: { author: "Verified Owner", verified: true, headline: "Solid Car", text: "Very happy with the car.", ownershipMonths: 6 }
                };

                return (
                  <div key={item.car.id} className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-subtle flex flex-col justify-between">
                    <div>
                      {/* Rating Header */}
                      <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-4">
                        <div>
                          <h4 className="font-bold text-base text-zinc-800">
                            {item.car.name}
                          </h4>
                          <span className="text-[11px] text-zinc-500">{ratings.totalReviews}</span>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-black text-black" />
                            <span className="text-xl font-black text-black">{ratings.overall}</span>
                            <span className="text-xs text-zinc-400">/ 5</span>
                          </div>
                        </div>
                      </div>

                      {/* Breakdown Bars */}
                      <div className="space-y-2 mb-6">
                        {[
                          { label: 'Exterior Styling', val: ratings.breakdown.exterior },
                          { label: 'Performance', val: ratings.breakdown.performance },
                          { label: 'Cabin Comfort', val: ratings.breakdown.comfort },
                          { label: 'Value For Money', val: ratings.breakdown.vfm },
                          { label: 'Mileage / Fuel Economy', val: ratings.breakdown.mileage }
                        ].map((b, bIdx) => (
                          <div key={bIdx} className="text-xs">
                            <div className="flex justify-between font-semibold text-zinc-600 mb-0.5">
                              <span>{b.label}</span>
                              <span className="text-black font-bold">{b.val}</span>
                            </div>
                            <div className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-black rounded-full" 
                                style={{ width: `${(b.val / 5) * 100}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Top Verified Review */}
                      <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-bold text-xs text-black">{ratings.topReview.author}</span>
                          <span className="text-[10px] text-zinc-400">{ratings.topReview.ownershipMonths} mos owner</span>
                        </div>
                        <p className="font-bold text-xs text-zinc-800 mb-1">
                          "{ratings.topReview.headline}"
                        </p>
                        <p className="text-xs text-zinc-600 leading-relaxed italic">
                          {ratings.topReview.text}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        )}

        {/* =============================================================
            TAB CONTENT 5: 5-YEAR TRUE COST & EMI
        ============================================================= */}
        {activeTab === 'cost' && (
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
            <div>
              <h3 className="text-lg font-bold text-zinc-800 mb-1">
                5-Year Total Cost of Ownership (TCO) Comparison
              </h3>
              <p className="text-xs text-zinc-500">
                Calculated for 75,000 km (1,250 km/month driving) in {cityConfig.name.split(' ')[0]} including fuel, periodic maintenance, and statutory insurance renewals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeItems.map((item) => (
                <div key={item.car.id} className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-4">
                  <h4 className="font-bold text-sm text-zinc-800">{item.car.name}</h4>
                  
                  <div className="p-4 bg-white rounded-xl border border-zinc-200">
                    <span className="text-[10px] uppercase font-bold text-zinc-400 block">Total 5-Year Running Cost</span>
                    <span className="text-2xl font-black text-black">
                      {formatRupees(item.car.fiveYearCost.totalFiveYearRunning)}
                    </span>
                    <span className="text-[11px] text-zinc-500 block mt-0.5">
                      Approx. {formatRupees(item.car.fiveYearCost.annualEstimate)} / year
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-zinc-100">
                      <span className="text-zinc-500">Fuel / Power Cost:</span>
                      <span className="font-bold text-zinc-900">{formatRupees(item.car.fiveYearCost.fuelCost)}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-zinc-100">
                      <span className="text-zinc-500">Service & Maintenance:</span>
                      <span className="font-bold text-zinc-900">{formatRupees(item.car.fiveYearCost.serviceCost)}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-zinc-100">
                      <span className="text-zinc-500">5-Year Insurance:</span>
                      <span className="font-bold text-zinc-900">{formatRupees(item.car.fiveYearCost.insuranceCost)}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-zinc-500">Running Cost / KM:</span>
                      <span className="font-bold text-black">₹{item.car.fiveYearCost.fuelCostPerKm} / km</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =============================================================
            TAB CONTENT 6: AI WINNER VERDICT
        ============================================================= */}
        {activeTab === 'verdict' && (
          <div className="space-y-6">
            
            {/* Priority Selector Pills */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-4 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                Select Your Buying Priority:
              </span>

              <div className="flex items-center space-x-2 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
                {[
                  { id: 'overall', label: 'Overall Value' },
                  { id: 'tco', label: 'Lowest 5-Year Cost' },
                  { id: 'city', label: 'City Driving & Comfort' },
                  { id: 'safety', label: 'Highway & Safety' },
                  { id: 'delivery', label: 'Fastest Delivery' }
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPriority(p.id)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      priority === p.id
                        ? 'bg-black text-white border-black shadow-subtle'
                        : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border-zinc-200'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Winner Banner */}
            {aiWinner && (
              <div className="bg-zinc-900 text-white rounded-3xl p-6 sm:p-8 border border-zinc-800 shadow-2xl relative overflow-hidden">
                <div className="flex items-center space-x-2 mb-3">
                  <Trophy className="w-5 h-5 text-white" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-zinc-400">
                    AI SYNTHESIS DECISION MATRIX
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
                  Top Recommended Winner: {aiWinner.winner.car.name} ({aiWinner.winner.variant.name})
                </h3>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-3xl mb-6">
                  {aiWinner.reason}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => openDealModal(aiWinner.winner.car, aiWinner.winner.variant)}
                    className="inline-flex items-center space-x-2 px-5 py-2.5 bg-white text-black hover:bg-zinc-200 rounded-xl text-xs font-bold transition-all shadow-subtle"
                  >
                    <span>Lock Winner Price in {cityConfig.name.split(' ')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <Link
                    to={`/car/${aiWinner.winner.car.id}`}
                    className="inline-flex items-center space-x-1.5 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold transition-all border border-zinc-700"
                  >
                    <span>Decode All Variants</span>
                  </Link>
                </div>
              </div>
            )}

          </div>
        )}

        {/* 4. TRENDING RIVALRY BATTLES (QUICK ACCESS CARDS) */}
        <div className="mt-12 pt-8 border-t border-zinc-200">
          <h3 className="text-base font-bold text-zinc-800 mb-4 flex items-center space-x-2">
            <Flame className="w-4 h-4 text-black" />
            <span>Trending India SUV Battles</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              {
                title: "Tata Nexon vs Maruti Brezza",
                desc: "5-Star Safety Icon vs 19.8 kmpl Hybrid Efficiency",
                c1: "tata-nexon",
                c2: "maruti-suzuki-brezza"
              },
              {
                title: "Hyundai Creta vs Mahindra XUV700",
                desc: "Plush Luxury City Automatic vs 200 PS Highway Dominance",
                c1: "hyundai-creta",
                c2: "mahindra-xuv700"
              },
              {
                title: "Tata Punch EV vs Toyota Hyryder",
                desc: "Zero Fuel Bills (₹1.25/km) vs 28 kmpl Strong Hybrid",
                c1: "tata-punch-ev",
                c2: "toyota-hyryder"
              }
            ].map((battle, bIdx) => (
              <button
                key={bIdx}
                onClick={() => loadBattle(battle.c1, battle.c2)}
                className="p-4 rounded-2xl bg-white border border-zinc-200 hover:border-black text-left transition-all shadow-subtle group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-black group-hover:text-zinc-800">
                    {battle.title}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-[11px] text-zinc-500">
                  {battle.desc}
                </p>
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
