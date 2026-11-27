import React, { useState, useMemo } from 'react';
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
            <h1 className="text-xl sm:text-2xl font-black text-black">
              Live Delivery Waiting & Discount Tracker
            </h1>
          </div>

          {/* City Selector */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-zinc-500">Auditing for:</span>
            <div className="relative">
              <select
                value={cityConfig.name.split(' ')[0].toLowerCase()}
                onChange={(e) => {
                  const targetKey = Object.keys(citiesList).find(k => k.toLowerCase().includes(e.target.value.toLowerCase())) || 'delhi';
                  setSelectedCityKey(targetKey);
                }}
                className="px-3.5 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-xs font-bold text-black focus:outline-none focus:border-black cursor-pointer appearance-none pr-8 shadow-subtle"
              >
                <option value="delhi">Delhi (NCT)</option>
                <option value="mumbai">Mumbai (MH)</option>
                <option value="bangalore">Bangalore (KA)</option>
                <option value="hyderabad">Hyderabad (TG)</option>
                <option value="pune">Pune (MH)</option>
                <option value="ahmedabad">Ahmedabad (GJ)</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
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
              <h3 className="text-xl font-black text-black">
                {fastestDeliveryCar.name}
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5 mb-4">
                {fastestDeliveryCar.tagline}
              </p>
            </div>

            <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-zinc-400 block">Waiting Period</span>
                <span className="text-xs font-extrabold text-black">{fastestDeliveryCar.waitingPeriod}</span>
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
              <h3 className="text-xl font-black text-black">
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
              <h3 className="text-xl font-black text-black">
                {highestDemandCar.name}
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5 mb-4">
                {highestDemandCar.tagline}
              </p>
            </div>

            <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-zinc-400 block">Waitlist Duration</span>
                <span className="text-xs font-extrabold text-black">{highestDemandCar.waitingPeriod}</span>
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
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-xs font-bold text-black focus:outline-none focus:border-black"
            >
              <option value="all">All Brands</option>
              <option value="Tata">Tata Motors</option>
              <option value="Mahindra">Mahindra</option>
              <option value="Hyundai">Hyundai</option>
              <option value="Maruti Suzuki">Maruti Suzuki</option>
              <option value="Toyota">Toyota</option>
            </select>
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
                            className="w-14 h-10 object-cover rounded-xl border border-zinc-200 shrink-0"
                          />
                          <div>
                            <span className="text-[10px] font-bold uppercase text-zinc-400 block">{car.brand}</span>
                            <h4 className="font-extrabold text-black text-sm">{car.name}</h4>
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
                            <span>{car.waitingPeriod}</span>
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
