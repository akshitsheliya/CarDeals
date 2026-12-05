import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Clock, 
  Fuel, 
  Gauge, 
  Tag, 
  ArrowRight, 
  GitCompare, 
  Check
} from 'lucide-react';
import { useCity } from '../context/CityContext';
import { useCompare } from '../context/CompareContext';

export default function CarCard({ car }) {
  const { calculateCarRange, cityConfig } = useCity();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  const isCompared = isInCompare(car.id);
  const priceRange = calculateCarRange(car);

  const toggleCompare = () => {
    if (isCompared) {
      removeFromCompare(car.id);
    } else {
      addToCompare(car);
    }
  };

  const isFiveStar = car.safetyRating?.includes('5-Star');
  const isImmediate = car.waitingPeriod?.toLowerCase().includes('immediate');

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-slate-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
      
      {/* Top Studio Media Container — Clean, Unobstructed Car Visual */}
      <div className="relative aspect-[16/10] overflow-hidden bg-white p-4 sm:p-5 flex items-center justify-center border-b border-slate-100">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top-Left: Subtle Safety Pill */}
        <div className="absolute top-3 left-3">
          <div className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
            isFiveStar 
              ? 'bg-sky-50/95 text-sky-700 border-sky-200/80' 
              : 'bg-slate-50/95 text-slate-700 border-slate-200/80'
          }`}>
            <Shield className="w-3 h-3 shrink-0" />
            <span>{car.safetyRating.split('(')[0].replace('★', '').trim()}</span>
          </div>
        </div>

        {/* Top-Right: Calm Delivery / Wait Pill */}
        <div className="absolute top-3 right-3">
          <div className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
            isImmediate
              ? 'bg-emerald-50/95 text-emerald-700 border-emerald-200/80'
              : 'bg-amber-50/95 text-amber-700 border-amber-200/80'
          }`}>
            <Clock className="w-3 h-3 shrink-0" />
            <span>{car.waitingPeriod.split('in')[0].trim()}</span>
          </div>
        </div>
      </div>

      {/* Card Body — Spacious & Scannable */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand, Body Type & Seating */}
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-1.5">
            <span className="uppercase tracking-wider">{car.brand} · {car.bodyType}</span>
            <span className="text-slate-600 font-semibold">{car.seatingCapacity}</span>
          </div>

          {/* Car Name */}
          <h3 className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-slate-700 transition-colors">
            {car.name}
          </h3>

          <p className="text-sm text-slate-500 line-clamp-1 mt-1 mb-4">
            {car.tagline}
          </p>

          {/* Clean Price Section (No Nested Boxes) */}
          <div className="py-3.5 px-4 bg-slate-50/80 rounded-xl border border-slate-100 mb-4">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-medium">Est. On-Road ({cityConfig.name.split(' ')[0]})</span>
              <span>Incl. RTO & Ins.</span>
            </div>
            
            <div className="text-xl sm:text-[22px] font-extrabold tracking-tight text-slate-900">
              {priceRange.displayRange}
            </div>

            <div className="text-xs text-slate-500 mt-1">
              Ex-Showroom: {car.exShowroomPrice.display}
            </div>
          </div>

          {/* Clean Offer / Discount Line (Moved off the car photo for clarity) */}
          {car.currentDiscount && car.discountAmount > 0 && (
            <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200/60 text-emerald-800 text-xs font-semibold mb-4">
              <Tag className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">{car.currentDiscount}</span>
            </div>
          )}

          {/* Clean Inline Specs Row (Replaces heavy grey pill blocks) */}
          <div className="flex items-center justify-between text-xs text-slate-600 pb-4 border-b border-slate-100 mb-4 gap-2">
            <div className="flex items-center space-x-1.5 min-w-0">
              <Fuel className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate font-medium">{car.fuelTypes.join(' / ')}</span>
            </div>
            <div className="flex items-center space-x-1.5 shrink-0">
              <Gauge className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="font-medium">{car.mileage.split('(')[0].trim()}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2.5">
          <Link
            to={`/car/${car.id}`}
            className="flex-1 inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-all shadow-sm group/btn"
          >
            <span>Decode Variants</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>

          <button
            onClick={toggleCompare}
            className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center space-x-1.5 ${
              isCompared
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
            title={isCompared ? "Remove from comparison" : "Add to comparison"}
          >
            {isCompared ? (
              <>
                <Check className="w-4 h-4" />
                <span className="hidden sm:inline text-xs font-semibold">Added</span>
              </>
            ) : (
              <>
                <GitCompare className="w-4 h-4" />
                <span className="hidden sm:inline text-xs font-semibold">Compare</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
