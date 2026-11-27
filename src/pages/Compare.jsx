import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  GitCompare, 
  Shield, 
  Fuel, 
  Sparkles, 
  Clock, 
  Tag, 
  Check, 
  X, 
  Plus, 
  Trash2, 
  ChevronRight,
  Zap,
  RotateCcw,
  Trophy,
  SlidersHorizontal,
  TrendingDown,
  Gauge,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Flame,
  ArrowRight
} from 'lucide-react';
import { CARS_DATA } from '../data/carsData';
import { useCompare } from '../context/CompareContext';
import { useCity } from '../context/CityContext';

export default function Compare() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { cityConfig, calculateOnRoad, formatRupees, formatLakh } = useCity();
  const { comparedCars, addToCompare, removeFromCompare, clearCompare } = useCompare();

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

  // AI Winner Priority Mode
  // 'overall' | 'tco' | 'city' | 'safety' | 'delivery'
  const [priority, setPriority] = useState('overall');

  // Matrix Filter Toggles
  const [showOnlyDiffs, setShowOnlyDiffs] = useState(false);
  const [highlightBest, setHighlightBest] = useState(true);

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

  // Add 3rd car slot
  const handleAddSlot = (carId) => {
    if (slots.length >= 3) return;
    const targetCar = CARS_DATA.find((c) => c.id === carId) || 
      CARS_DATA.find((c) => !slots.some((s) => s.carId === c.id)) || 
      CARS_DATA[2];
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
      // Lowest 5-year running cost
      const sorted = [...activeItems].sort((a, b) => a.car.fiveYearCost.totalFiveYearRunning - b.car.fiveYearCost.totalFiveYearRunning);
      const winner = sorted[0];
      const runnerUp = sorted[1];
      const savings = (runnerUp?.car.fiveYearCost.totalFiveYearRunning || 0) - winner.car.fiveYearCost.totalFiveYearRunning;
      return {
        winner,
        reason: `${winner.car.name} takes the crown with the lowest 5-year total running cost of ${formatRupees(winner.car.fiveYearCost.totalFiveYearRunning)}${savings > 0 ? `, saving you approx ${formatRupees(savings)} compared to ${runnerUp.car.name}` : ''}.`
      };
    }

    if (priority === 'safety') {
      // Highest NCAP safety score
      const sorted = [...activeItems].sort((a, b) => b.car.safetyScore - a.car.safetyScore);
      const winner = sorted[0];
      return {
        winner,
        reason: `${winner.car.name} dominates with a verified ${winner.car.safetyRating} (${winner.car.safetyScore}/100 benchmark score), featuring standard 6 airbags and rigid high-strength steel architecture.`
      };
    }

    if (priority === 'delivery') {
      // Shortest waiting period
      const sorted = [...activeItems].sort((a, b) => {
        const aImm = a.car.waitingPeriod.toLowerCase().includes('immediate');
        const bImm = b.car.waitingPeriod.toLowerCase().includes('immediate');
        if (aImm) return -1;
        if (bImm) return 1;
        return 0;
      });
      const winner = sorted[0];
      return {
        winner,
        reason: `${winner.car.name} wins for fastest handover with '${winner.car.waitingPeriod}' in ${cityConfig.name.split(' ')[0]}, bypassing lengthy production waiting queues.`
      };
    }

    if (priority === 'city') {
      // Light city driving, automatic efficiency
      const winner = activeItems.find((i) => i.car.bodyType === 'EV' || i.variant.fuel === 'EV' || i.variant.fuel === 'Hybrid') || 
                     activeItems.find((i) => i.car.name.includes('Creta') || i.car.name.includes('Brezza')) ||
                     activeItems[0];
      return {
        winner,
        reason: `${winner.car.name} (${winner.variant.name}) delivers the smoothest city commute with light steering dynamics, zero cabin fatigue, and high bumper-to-bumper fuel efficiency.`
      };
    }

    // Default: Overall Value
    // Evaluates safety, on-road price, discount, and VFM features
    const sorted = [...activeItems].sort((a, b) => {
      const scoreA = (a.car.safetyScore * 1.5) - (a.onRoad.totalOnRoad / 100000) + (a.car.discountAmount / 10000);
      const scoreB = (b.car.safetyScore * 1.5) - (b.onRoad.totalOnRoad / 100000) + (b.car.discountAmount / 10000);
      return scoreB - scoreA;
    });
    const winner = sorted[0];
    const other = activeItems.find((i) => i.car.id !== winner.car.id) || activeItems[1];
    return {
      winner,
      reason: `${winner.car.name} ${winner.variant.name} represents the undisputed Value-for-Money champion. It balances ${winner.car.safetyRating}, an attractive net on-road price of ${winner.onRoad.formattedTotalExact}, and strong equipment levels.`
    };
  }, [activeItems, priority, cityConfig, formatRupees]);

  // Cars available to add as 3rd car
  const availableToAdd = CARS_DATA.filter((car) => !slots.some((s) => s.carId === car.id));

  // Max 5-year cost for relative bar chart scale
  const max5YearCost = Math.max(...activeItems.map((i) => i.car.fiveYearCost.totalFiveYearRunning), 850000);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 pb-28 selection:bg-black selection:text-white">
      
      {/* Top Breadcrumb & Header Bar */}
      <div className="bg-white/90 backdrop-blur-md border-b border-zinc-200 sticky top-16 sm:top-20 z-40 transition-all shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          <div className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-zinc-500">
            <Link to="/" className="hover:text-black transition-colors">Home</Link>
            <span>/</span>
            <Link to="/cars" className="hover:text-black transition-colors">New Cars</Link>
            <span>/</span>
            <span className="font-bold text-black">AI Comparison Deck</span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-xs text-zinc-500 hidden md:inline">
              Pricing in: <strong className="text-black">{cityConfig.name}</strong>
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
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-zinc-600 hover:text-black hover:bg-zinc-100 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Deck</span>
            </button>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Title Area */}
        <div className="mb-8">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-900 border border-zinc-200 mb-2">
            <GitCompare className="w-3.5 h-3.5 text-black" />
            <span>SIDE-BY-SIDE INTELLIGENCE ENGINE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
            Compare New Cars & Decoded Variants
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            Compare on-road prices, 5-year running costs, Bharat NCAP ratings, and feature lists without dealer bias.
          </p>
        </div>

        {/* 1. SMART CAR & VARIANT SELECTOR HEADER (3-COLUMN GRID) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {activeItems.map((item, idx) => {
            return (
              <div
                key={item.car.id}
                className="bg-white rounded-3xl border border-zinc-200 p-5 shadow-elevated flex flex-col justify-between relative group hover:border-zinc-400 transition-all"
              >
                {/* Remove button if > 2 slots */}
                {slots.length > 2 && (
                  <button
                    onClick={() => handleRemoveSlot(idx)}
                    className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-zinc-100 hover:bg-black hover:text-white text-zinc-500 transition-colors"
                    title="Remove from comparison"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}

                <div>
                  {/* Car Image with Badge */}
                  <div className="relative aspect-[16/10] bg-zinc-100 rounded-2xl overflow-hidden mb-4 border border-zinc-200">
                    <img
                      src={item.car.image}
                      alt={item.car.name}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black text-white">
                        {item.car.safetyRating.split('(')[0]}
                      </span>
                    </div>
                  </div>

                  {/* Switch Car Dropdown */}
                  <div className="mb-3">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                      Slot #{idx + 1} Car Model
                    </label>
                    <div className="relative">
                      <select
                        value={item.car.id}
                        onChange={(e) => handleSwitchCar(idx, e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-xs sm:text-sm font-bold text-black focus:outline-none focus:border-black cursor-pointer appearance-none pr-8 shadow-subtle"
                      >
                        {CARS_DATA.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.brand} {c.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Switch Variant Dropdown */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                        Selected Trim / Variant
                      </label>
                      {item.variant.isVFM && (
                        <span className="text-[10px] font-bold text-black bg-zinc-100 px-1.5 py-0.5 rounded">
                          ★ VFM Pick
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <select
                        value={item.variant.id}
                        onChange={(e) => handleSwitchVariant(idx, e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-xs font-semibold text-black focus:outline-none focus:border-black cursor-pointer appearance-none pr-8 shadow-subtle"
                      >
                        {item.car.variants.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name} ({formatRupees(v.price)}) {v.isVFM ? '★ VFM' : ''}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* On-Road Price Block */}
                  <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-200 mb-4">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 block mb-0.5">
                      Est. On-Road ({cityConfig.name.split(' ')[0]})
                    </span>
                    <span className="text-2xl font-black text-black block">
                      {item.onRoad.formattedTotalExact}
                    </span>
                    <span className="text-[11px] text-zinc-500 mt-0.5 block">
                      Ex-Showroom: {formatRupees(item.variant.price)}
                    </span>
                  </div>
                </div>

                <Link
                  to={`/car/${item.car.id}`}
                  className="w-full inline-flex items-center justify-center space-x-1.5 py-2.5 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition-all shadow-subtle"
                >
                  <span>Decode {item.car.name}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>

              </div>
            );
          })}

          {/* Slot placeholder if only 2 cars */}
          {slots.length < 3 && (
            <div className="bg-white rounded-3xl border-2 border-dashed border-zinc-300 p-8 flex flex-col items-center justify-center text-center hover:border-black transition-colors min-h-[350px]">
              <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center text-zinc-400 mb-3">
                <Plus className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-base font-bold text-black mb-1">
                Add 3rd Car to Compare
              </h3>
              <p className="text-xs text-zinc-500 mb-5 max-w-xs">
                Compare up to 3 models simultaneously across specs, safety, and 5-year running costs.
              </p>

              <select
                onChange={(e) => {
                  if (e.target.value) handleAddSlot(e.target.value);
                }}
                defaultValue=""
                className="px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs font-bold text-black focus:outline-none focus:border-black cursor-pointer shadow-subtle"
              >
                <option value="" disabled>+ Choose 3rd Car...</option>
                {availableToAdd.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.brand} {c.name} ({c.exShowroomPrice.display})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* 2. KILLER FEATURE: INTERACTIVE "AI WINNER VERDICT" BAR */}
        <div className="mb-10 bg-zinc-900 text-white rounded-3xl p-6 sm:p-8 border border-zinc-800 shadow-elevated">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <Trophy className="w-4 h-4 text-white" />
                <span className="text-xs font-black uppercase tracking-wider text-zinc-400">
                  AI DECISION MATRIX
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white text-black">
                  Interactive Verdict
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                Which Car Wins For Your Specific Needs?
              </h2>
            </div>

            {/* Priority Selector Pills */}
            <div className="flex flex-wrap items-center gap-1.5 bg-zinc-800/90 p-1.5 rounded-2xl border border-zinc-700/60">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 px-2 hidden sm:inline">
                Priority:
              </span>
              {[
                { id: 'overall', label: 'Overall Value' },
                { id: 'tco', label: 'Lowest 5-Year Cost' },
                { id: 'city', label: 'City & Comfort' },
                { id: 'safety', label: 'Highway & Safety' },
                { id: 'delivery', label: 'Fastest Delivery' }
              ].map((pill) => {
                const isActive = priority === pill.id;
                return (
                  <button
                    key={pill.id}
                    onClick={() => setPriority(pill.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-white text-black shadow-subtle'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Winner Announcement */}
          {aiWinner && (
            <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center space-x-4">
                <img
                  src={aiWinner.winner.car.image}
                  alt={aiWinner.winner.car.name}
                  className="w-20 h-14 object-cover rounded-2xl border border-zinc-700 shrink-0"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-zinc-400">
                      Algorithmic Winner:
                    </span>
                    <span className="text-xs font-black text-black bg-white px-2 py-0.5 rounded-md">
                      #{priority.toUpperCase()} TOP CHOICE
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white mt-0.5">
                    {aiWinner.winner.car.name} ({aiWinner.winner.variant.name})
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-1 max-w-3xl leading-relaxed">
                    {aiWinner.reason}
                  </p>
                </div>
              </div>

              <Link
                to={`/car/${aiWinner.winner.car.id}`}
                className="inline-flex items-center space-x-2 px-5 py-2.5 bg-white text-black hover:bg-zinc-200 rounded-xl text-xs font-extrabold transition-colors shrink-0 self-start md:self-auto shadow-subtle"
              >
                <span>Inspect Winner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

        </div>

        {/* 3. "HIDE COMMON FEATURES" & COMPARISON MATRIX */}
        <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-elevated mb-12">
          
          {/* Matrix Controls Sticky Bar */}
          <div className="p-4 sm:p-5 bg-zinc-50 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <SlidersHorizontal className="w-4 h-4 text-black" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-black">
                Comprehensive Comparison Matrix
              </span>
            </div>

            <div className="flex items-center space-x-4">
              {/* Show Only Diffs Toggle */}
              <button
                onClick={() => setShowOnlyDiffs(!showOnlyDiffs)}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  showOnlyDiffs
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300'
                }`}
              >
                {showOnlyDiffs ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showOnlyDiffs ? 'Showing Only Differences' : 'Show Only Differences'}</span>
              </button>

              {/* Highlight Best in Class */}
              <button
                onClick={() => setHighlightBest(!highlightBest)}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  highlightBest
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Highlight Best-in-Class</span>
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              
              {/* Table Column Headers */}
              <thead>
                <tr className="border-b border-zinc-200 bg-white">
                  <th className="p-4 sm:p-5 w-1/4 text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Parameter
                  </th>
                  {activeItems.map((item) => (
                    <th key={item.car.id} className="p-4 sm:p-5 w-1/4 align-top">
                      <p className="text-xs text-zinc-400 font-bold uppercase">{item.car.brand}</p>
                      <h4 className="text-base font-extrabold text-black">{item.car.name}</h4>
                      <p className="text-xs text-zinc-500 font-medium">{item.variant.name}</p>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-100 text-xs sm:text-sm">
                
                {/* CATEGORY 1: PRICING & DISCOUNTS */}
                <tr className="bg-zinc-100/60 font-black text-black text-xs uppercase tracking-wider">
                  <td colSpan={activeItems.length + 1} className="py-2.5 px-4 sm:px-5">
                    1. Pricing, Taxes & Discounts ({cityConfig.name.split(' ')[0]})
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    Ex-Showroom Price
                  </td>
                  {activeItems.map((item) => (
                    <td key={item.car.id} className="p-4 sm:p-5 font-bold text-black">
                      {formatRupees(item.variant.price)}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    Effective On-Road Price
                  </td>
                  {activeItems.map((item) => {
                    const isLowest = highlightBest && activeItems.every((other) => other.onRoad.totalOnRoad >= item.onRoad.totalOnRoad);
                    return (
                      <td key={item.car.id} className="p-4 sm:p-5">
                        <span className={`text-base font-black ${isLowest ? 'text-black inline-block bg-zinc-100 px-2 py-0.5 rounded-lg border border-zinc-300' : 'text-zinc-900'}`}>
                          {item.onRoad.formattedTotalExact}
                        </span>
                        {isLowest && (
                          <span className="block text-[10px] text-zinc-600 font-bold mt-0.5">
                            ★ Lowest On-Road
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    Festive Cash Discount
                  </td>
                  {activeItems.map((item) => (
                    <td key={item.car.id} className="p-4 sm:p-5">
                      {item.car.discountAmount > 0 ? (
                        <span className="font-bold text-black bg-zinc-100 px-2 py-1 rounded-md text-xs">
                          {item.car.currentDiscount}
                        </span>
                      ) : (
                        <span className="text-zinc-400 italic text-xs">High Demand (No Discount)</span>
                      )}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    Waiting Period
                  </td>
                  {activeItems.map((item) => (
                    <td key={item.car.id} className="p-4 sm:p-5 font-semibold text-zinc-800">
                      {item.car.waitingPeriod}
                    </td>
                  ))}
                </tr>

                {/* CATEGORY 2: AI VARIANT VERDICT */}
                <tr className="bg-zinc-100/60 font-black text-black text-xs uppercase tracking-wider">
                  <td colSpan={activeItems.length + 1} className="py-2.5 px-4 sm:px-5">
                    2. AI Variant Decoder Analysis
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    Trim Value Status
                  </td>
                  {activeItems.map((item) => (
                    <td key={item.car.id} className="p-4 sm:p-5">
                      {item.variant.isVFM ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-black text-white">
                          ★ VFM Sweet Spot
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-600 border border-zinc-200">
                          Standard Trim
                        </span>
                      )}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    AI Decoder Rationale
                  </td>
                  {activeItems.map((item) => (
                    <td key={item.car.id} className="p-4 sm:p-5 text-xs text-zinc-700 leading-relaxed font-normal">
                      {item.variant.aiDecoderNote}
                    </td>
                  ))}
                </tr>

                {/* CATEGORY 3: PERFORMANCE & EFFICIENCY */}
                <tr className="bg-zinc-100/60 font-black text-black text-xs uppercase tracking-wider">
                  <td colSpan={activeItems.length + 1} className="py-2.5 px-4 sm:px-5">
                    3. Performance, Efficiency & Dimensions
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    Powertrain & Fuel
                  </td>
                  {activeItems.map((item) => (
                    <td key={item.car.id} className="p-4 sm:p-5 font-bold text-black">
                      {item.variant.fuel} • {item.variant.transmission}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    Claimed Mileage / Range
                  </td>
                  {activeItems.map((item) => (
                    <td key={item.car.id} className="p-4 sm:p-5 font-extrabold text-black">
                      {item.car.mileage}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    Boot Space & Ground Clearance
                  </td>
                  {activeItems.map((item) => (
                    <td key={item.car.id} className="p-4 sm:p-5 text-zinc-700 font-medium">
                      {item.car.bootSpace} • {item.car.groundClearance}
                    </td>
                  ))}
                </tr>

                {/* CATEGORY 4: SAFETY & KEY FEATURES */}
                <tr className="bg-zinc-100/60 font-black text-black text-xs uppercase tracking-wider">
                  <td colSpan={activeItems.length + 1} className="py-2.5 px-4 sm:px-5">
                    4. NCAP Safety & Variant Features
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    Crash Test Rating
                  </td>
                  {activeItems.map((item) => {
                    const isTopSafety = highlightBest && activeItems.every((other) => other.car.safetyScore <= item.car.safetyScore);
                    return (
                      <td key={item.car.id} className="p-4 sm:p-5">
                        <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-extrabold ${isTopSafety ? 'bg-black text-white' : 'bg-zinc-100 text-black border border-zinc-200'}`}>
                          <Shield className="w-3.5 h-3.5" />
                          <span>{item.car.safetyRating}</span>
                        </span>
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50">
                    Included Key Features
                  </td>
                  {activeItems.map((item) => (
                    <td key={item.car.id} className="p-4 sm:p-5">
                      <ul className="space-y-1.5 text-xs text-zinc-700">
                        {item.variant.keyFeatures.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center space-x-1.5">
                            <Check className="w-3.5 h-3.5 text-black shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* CATEGORY 5: 5-YEAR TRUE COST COMPARISON (VISUAL BAR CHART) */}
                <tr className="bg-zinc-100/60 font-black text-black text-xs uppercase tracking-wider">
                  <td colSpan={activeItems.length + 1} className="py-2.5 px-4 sm:px-5">
                    5. Visual 5-Year True Cost of Ownership (60,000 KM)
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-zinc-600 bg-zinc-50/50 align-top">
                    Total 5-Year Ownership Burden
                    <span className="block text-[11px] text-zinc-400 font-normal mt-1">
                      Visual comparison: Fuel + Periodic Maintenance + Insurance Renewals
                    </span>
                  </td>
                  {activeItems.map((item) => {
                    const tco = item.car.fiveYearCost;
                    const pct = Math.round((tco.totalFiveYearRunning / max5YearCost) * 100);
                    return (
                      <td key={item.car.id} className="p-4 sm:p-5 align-top">
                        <p className="text-xl font-black text-black">
                          {formatRupees(tco.totalFiveYearRunning)}
                        </p>
                        <span className="text-[11px] text-zinc-400 block mb-3">
                          ~{formatRupees(Math.round(tco.annualEstimate / 12))}/month
                        </span>

                        {/* Monochrome Progress Bar */}
                        <div className="w-full bg-zinc-100 h-3 rounded-full overflow-hidden border border-zinc-200 mb-2">
                          <div
                            className="bg-black h-full rounded-full transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        {/* Breakdown pills */}
                        <div className="space-y-1 text-[11px] text-zinc-500">
                          <div className="flex justify-between">
                            <span>Fuel / Charging:</span>
                            <strong className="text-black">{formatRupees(tco.fuelCost)}</strong>
                          </div>
                          <div className="flex justify-between">
                            <span>Service & Upkeep:</span>
                            <strong className="text-black">{formatRupees(tco.serviceCost)}</strong>
                          </div>
                          <div className="flex justify-between">
                            <span>Insurance (Yrs 2-5):</span>
                            <strong className="text-black">{formatRupees(tco.insuranceCost)}</strong>
                          </div>
                        </div>
                      </td>
                    );
                  })}
                </tr>

              </tbody>
            </table>
          </div>

        </div>

        {/* 4. POPULAR ONE-CLICK COMPARISONS */}
        <div className="my-16">
          <div className="flex items-center space-x-2 mb-4">
            <Flame className="w-4 h-4 text-black" />
            <h3 className="text-lg font-extrabold uppercase tracking-wider text-black">
              Trending Rivalry Battles (1-Click Load)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Battle 1: Nexon vs Brezza */}
            <div
              onClick={() => loadBattle('tata-nexon', 'maruti-suzuki-brezza')}
              className="bg-white border border-zinc-200 rounded-2xl p-4 hover:border-black hover:shadow-elevated transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-zinc-400 mb-2">
                <span>SUB-4M SUV RIVALRY</span>
                <span className="group-hover:translate-x-1 transition-transform text-black">Load →</span>
              </div>
              <h4 className="text-base font-extrabold text-black mb-1">
                Tata Nexon vs Maruti Brezza
              </h4>
              <p className="text-xs text-zinc-500">
                5-Star safety icon vs bulletproof 4-cylinder reliability and lowest service bills.
              </p>
            </div>

            {/* Battle 2: Creta vs XUV700 */}
            <div
              onClick={() => loadBattle('hyundai-creta', 'mahindra-xuv700')}
              className="bg-white border border-zinc-200 rounded-2xl p-4 hover:border-black hover:shadow-elevated transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-zinc-400 mb-2">
                <span>EXECUTIVE MIDSIZE CLASH</span>
                <span className="group-hover:translate-x-1 transition-transform text-black">Load →</span>
              </div>
              <h4 className="text-base font-extrabold text-black mb-1">
                Hyundai Creta vs Mahindra XUV700
              </h4>
              <p className="text-xs text-zinc-500">
                Silky city automatic & resale leader vs 200 PS highway dominator with Level-2 ADAS.
              </p>
            </div>

            {/* Battle 3: Punch EV vs Nexon */}
            <div
              onClick={() => loadBattle('tata-punch-ev', 'tata-nexon')}
              className="bg-white border border-zinc-200 rounded-2xl p-4 hover:border-black hover:shadow-elevated transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-zinc-400 mb-2">
                <span>EV VS PETROL COMMUTE</span>
                <span className="group-hover:translate-x-1 transition-transform text-black">Load →</span>
              </div>
              <h4 className="text-base font-extrabold text-black mb-1">
                Tata Punch EV vs Tata Nexon
              </h4>
              <p className="text-xs text-zinc-500">
                ₹1.25/km electric running cost & 0% RTO in Delhi vs turbocharged versatility.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
