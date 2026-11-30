import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  Tag, 
  TrendingDown, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Calendar, 
  MapPin, 
  ChevronDown,
  Filter,
  ArrowUpRight,
  Sparkles,
  Flame
} from 'lucide-react';
import { CARS_DATA } from '../data/carsData';
import { useCity } from '../context/CityContext';
import { useDeal } from '../context/DealContext';

function CitySelectorPopover({ currentCityName, citiesList, onSelectCity }) {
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
        className="flex items-center space-x-2 px-3.5 py-2 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-xl text-xs font-bold text-black focus:outline-none focus:border-black cursor-pointer shadow-subtle transition-all"
      >
        <MapPin className="w-3.5 h-3.5 text-black" />
        <span>{currentCityName.split(' ')[0]}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1.5 w-56 bg-white border border-zinc-300 rounded-2xl shadow-2xl z-50 p-2 max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 px-2 py-1">
            Audit City
          </p>
          {citiesList.map((city) => {
            const isSelected = city.name.toLowerCase().includes(currentCityName.toLowerCase().split(' ')[0]);
            return (
              <button
                key={city.key}
                type="button"
                onClick={() => {
                  onSelectCity(city.key);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium text-left transition-colors ${
                  isSelected ? 'bg-black text-white font-bold' : 'hover:bg-zinc-100 text-zinc-800'
                }`}
              >
                <span>{city.name}</span>
                <span className={`text-[10px] ${isSelected ? 'text-zinc-300' : 'text-zinc-400'}`}>
                  {city.state}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function BrandSelectorPopover({ selectedBrand, onSelectBrand }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    }
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const brands = [
    { key: 'all', label: 'All Brands' },
    { key: 'Tata', label: 'Tata Motors' },
    { key: 'Mahindra', label: 'Mahindra' },
    { key: 'Hyundai', label: 'Hyundai' },
    { key: 'Maruti Suzuki', label: 'Maruti Suzuki' },
    { key: 'Toyota', label: 'Toyota' }
  ];

  const currentLabel = brands.find((b) => b.key === selectedBrand)?.label || 'All Brands';

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-xl text-xs font-bold text-black focus:outline-none focus:border-black cursor-pointer shadow-subtle transition-all"
      >
        <span>{currentLabel}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-zinc-300 rounded-2xl shadow-2xl z-50 p-2 animate-in fade-in zoom-in-95 duration-150">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 px-2 py-1">
            Filter by Brand
          </p>
          {brands.map((b) => {
            const isSelected = selectedBrand === b.key;
            return (
              <button
                key={b.key}
                type="button"
                onClick={() => {
                  onSelectBrand(b.key);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-medium text-left transition-colors ${
                  isSelected ? 'bg-black text-white font-bold' : 'hover:bg-zinc-100 text-zinc-800'
                }`}
              >
                <span>{b.label}</span>
                {isSelected && <span className="text-[10px] text-white">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function WaitingAndDiscounts() {
  const { cityConfig, citiesList, setSelectedCityKey, formatRupees, formatLakh } = useCity();
  const { openDealModal } = useDeal();

  // Filter tabs: 'all' | 'immediate' | 'discounted' | 'suv'
  const [filterMode, setFilterMode] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');

  // Filtered cars
  const displayedCars = useMemo(() => {
    return CARS_DATA.filter((car) => {
      if (selectedBrand !== 'all' && car.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
        return false;
      }
      if (filterMode === 'immediate') {
        return car.waitingPeriod.toLowerCase().includes('immediate') || car.waitingPeriod.includes('2-4');
      }
      if (filterMode === 'discounted') {
        return car.discountAmount && car.discountAmount > 0;
      }
      if (filterMode === 'suv') {
        return car.bodyType.includes('SUV');
      }
      return true;
    });
  }, [filterMode, selectedBrand]);

  // Top metric highlights
  const fastestDeliveryCar = CARS_DATA.find((c) => c.waitingPeriod.toLowerCase().includes('immediate')) || CARS_DATA[3];
  const biggestDiscountCar = [...CARS_DATA].sort((a, b) => b.discountAmount - a.discountAmount)[0];
  const highestDemandCar = CARS_DATA.find((c) => c.id === 'hyundai-creta') || CARS_DATA[1];

  const cityName = cityConfig.name.split(' ')[0];
  const formatCityWait = (str) => {
    if (!str) return '';
    return str
      .replace(/in Delhi/gi, `in ${cityName}`)
      .replace(/\(Delhi Yard\)/gi, `(${cityName} Yard)`);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 pb-28 selection:bg-black selection:text-white">
      
      {/* Top Header */}
      <div className="bg-white border-b border-zinc-200 sticky top-16 sm:top-20 z-30 shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                REAL-TIME INVENTORY AUDIT
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-zinc-800">
              Live Delivery Waiting & Discount Tracker
            </h1>
          </div>

          {/* City Selector Custom Popover */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-zinc-500">Auditing for:</span>
            <CitySelectorPopover
              currentCityName={cityConfig.name}
              citiesList={citiesList}
              onSelectCity={(key) => setSelectedCityKey(key)}
            />
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* 1. TOP SUMMARY BENTO CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          
          {/* Card 1: Fastest Delivery */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-subtle hover:border-black transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-zinc-400 mb-2">
                <span className="uppercase tracking-wider">Fastest Delivery Handover</span>
                <Clock className="w-4 h-4 text-black" />
              </div>
              <h3 className="text-xl font-bold text-zinc-800">
                {fastestDeliveryCar.name}
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5 mb-4">
                {fastestDeliveryCar.tagline}
              </p>
            </div>

            <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-zinc-400 block">Waiting Period</span>
                <span className="text-xs font-extrabold text-black">{formatCityWait(fastestDeliveryCar.waitingPeriod)}</span>
              </div>
              <button
                onClick={() => openDealModal(fastestDeliveryCar)}
                className="px-3 py-1.5 bg-black text-white hover:bg-zinc-800 rounded-xl text-xs font-bold transition-colors"
              >
                Lock Deal
              </button>
            </div>
          </div>

          {/* Card 2: Biggest Cash Benefit */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-subtle hover:border-black transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-zinc-400 mb-2">
                <span className="uppercase tracking-wider">Biggest Cash Benefit</span>
                <Tag className="w-4 h-4 text-black" />
              </div>
              <h3 className="text-xl font-bold text-zinc-800">
                {biggestDiscountCar.name}
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5 mb-4">
                {biggestDiscountCar.tagline}
              </p>
            </div>

            <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-zinc-400 block">Total Benefit</span>
                <span className="text-xs font-black text-black">{formatRupees(biggestDiscountCar.discountAmount)} Off</span>
              </div>
              <button
                onClick={() => openDealModal(biggestDiscountCar)}
                className="px-3 py-1.5 bg-black text-white hover:bg-zinc-800 rounded-xl text-xs font-bold transition-colors"
              >
                Lock Deal
              </button>
            </div>
          </div>

          {/* Card 3: Highest Demand SUV */}
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-subtle hover:border-black transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-zinc-400 mb-2">
                <span className="uppercase tracking-wider">Highest Demand Backlog</span>
                <Flame className="w-4 h-4 text-black" />
              </div>
              <h3 className="text-xl font-bold text-zinc-800">
                {highestDemandCar.name}
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5 mb-4">
                {highestDemandCar.tagline}
              </p>
            </div>

            <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-zinc-400 block">Waitlist Duration</span>
                <span className="text-xs font-extrabold text-black">{formatCityWait(highestDemandCar.waitingPeriod)}</span>
              </div>
              <button
                onClick={() => openDealModal(highestDemandCar)}
                className="px-3 py-1.5 bg-black text-white hover:bg-zinc-800 rounded-xl text-xs font-bold transition-colors"
              >
                Lock Deal
              </button>
            </div>
          </div>

        </div>

        {/* 2. INTERACTIVE FILTER CONTROLS */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-4 sm:p-5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-subtle">
          
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Cars' },
              { id: 'immediate', label: 'Immediate Handover Ready' },
              { id: 'discounted', label: 'Maximum Cash Discount' },
              { id: 'suv', label: 'SUV Segment Only' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterMode(f.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                  filterMode === f.id
                    ? 'bg-black text-white border-black shadow-subtle'
                    : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border-zinc-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Brand Filter */}
          <div className="flex items-center space-x-2 shrink-0">
            <span className="text-xs font-semibold text-zinc-500">Brand:</span>
            <BrandSelectorPopover
              selectedBrand={selectedBrand}
              onSelectBrand={(brandKey) => setSelectedBrand(brandKey)}
            />
          </div>

        </div>

        {/* 3. THE LIVE TRACKER TABLE / GRID */}
        <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-elevated mb-12">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  <th className="py-4 px-6">Car Model & Trim</th>
                  <th className="py-4 px-4">Waiting Period ({cityConfig.name.split(' ')[0]})</th>
                  <th className="py-4 px-4">Current Month's Discount</th>
                  <th className="py-4 px-4">Recommended VFM Trim</th>
                  <th className="py-4 px-6 text-right">Lock Offer</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-100 text-xs sm:text-sm">
                {displayedCars.map((car) => {
                  const isImmediate = car.waitingPeriod.toLowerCase().includes('immediate');
                  const isLong = car.waitingPeriod.includes('8-12') || car.waitingPeriod.includes('6-8');
                  const vfmVariant = car.variants.find((v) => v.isVFM) || car.variants[0];

                  return (
                    <tr key={car.id} className="hover:bg-zinc-50/80 transition-colors">
                      
                      {/* Car Model & Image */}
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3.5">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-14 h-10 object-contain bg-white p-1 rounded-xl border border-zinc-200 shrink-0"
                          />
                          <div>
                            <span className="text-[10px] font-bold uppercase text-zinc-400 block">{car.brand}</span>
                            <h4 className="font-bold text-zinc-800 text-sm">{car.name}</h4>
                            <span className="text-[11px] text-zinc-500">{car.bodyType} • {car.safetyRating.split('(')[0]}</span>
                          </div>
                        </div>
                      </td>

                      {/* Waiting Period with Visual Bar */}
                      <td className="py-4 px-4">
                        <div className="space-y-1.5 max-w-[180px]">
                          <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            isImmediate 
                              ? 'bg-zinc-900 text-white' 
                              : isLong 
                              ? 'bg-zinc-100 text-zinc-700 border border-zinc-200' 
                              : 'bg-zinc-100 text-black border border-zinc-300'
                          }`}>
                            <Clock className="w-3 h-3" />
                            <span>{formatCityWait(car.waitingPeriod)}</span>
                          </span>

                          {/* Urgency Progress Indicator */}
                          <div className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden border border-zinc-200">
                            <div 
                              className={`h-full rounded-full ${isImmediate ? 'bg-black w-full' : isLong ? 'bg-zinc-400 w-1/4' : 'bg-zinc-700 w-2/3'}`}
                            />
                          </div>
                          <span className="text-[10px] text-zinc-400 block">
                            {isImmediate ? 'Ready for yard delivery' : isLong ? 'Factory backlog' : 'Normal dispatch'}
                          </span>
                        </div>
                      </td>

                      {/* Current Month's Discount */}
                      <td className="py-4 px-4">
                        {car.discountAmount > 0 ? (
                          <div className="space-y-0.5">
                            <span className="font-black text-black text-sm">
                              {formatRupees(car.discountAmount)}
                            </span>
                            <p className="text-[11px] text-zinc-500 leading-tight">
                              {car.currentDiscount}
                            </p>
                          </div>
                        ) : (
                          <span className="text-zinc-400 italic text-xs">
                            High Demand (No Cash Cut)
                          </span>
                        )}
                      </td>

                      {/* Recommended VFM Trim */}
                      <td className="py-4 px-4">
                        <div className="space-y-0.5">
                          <span className="font-extrabold text-black text-xs block truncate max-w-[150px]">
                            {vfmVariant.name}
                          </span>
                          <span className="text-[11px] text-zinc-500">
                            Ex: {formatRupees(vfmVariant.price)}
                          </span>
                        </div>
                      </td>

                      {/* Lock Offer Button */}
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => openDealModal(car, vfmVariant)}
                          className="inline-flex items-center space-x-1.5 py-2 px-3.5 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition-all shadow-subtle shrink-0"
                        >
                          <span>Lock Deal (Zero Spam)</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>

          <div className="p-4 sm:p-5 bg-zinc-50 border-t border-zinc-200 text-xs text-zinc-600 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-black shrink-0" />
            <span>
              <strong>Zero Spam Policy:</strong> When you generate a deal pass, you receive an anonymous token valid at authorized partner dealerships. No salespeople will ever contact your personal phone number.
            </span>
          </div>

        </div>

        {/* 4. HIGH-REVENUE CONTEXTUAL NATIVE AD */}
        <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-subtle">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200">
                SPONSORED
              </span>
              <span className="text-xs font-bold text-zinc-700">Prime Auto Loan Sanction</span>
            </div>
            <h3 className="text-xl font-extrabold text-black">
              Instant Pre-Approved Car Loan at 8.45% ROI
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed">
              Check your pre-approved car loan sanction without dropping your CIBIL score. 100% on-road funding available on all new cars in {cityConfig.name}. Zero physical paperwork required.
            </p>
          </div>

          <button
            onClick={() => alert("Soft pre-approval check initiated. Zero telecaller spam guarantee active.")}
            className="inline-flex items-center space-x-2 px-6 py-3.5 bg-black hover:bg-zinc-800 text-white rounded-2xl text-xs sm:text-sm font-extrabold transition-all shadow-subtle shrink-0"
          >
            <span>Check Eligibility Without CIBIL Impact</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
