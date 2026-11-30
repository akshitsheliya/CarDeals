import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Clock, 
  Fuel, 
  Sparkles, 
  Tag, 
  ArrowRight, 
  GitCompare, 
  Check, 
  LockOpen
} from 'lucide-react';
import { useCity } from '../context/CityContext';
import { useCompare } from '../context/CompareContext';

export default function CarCard({ car }) {
  const { calculateCarRange, selectedCityKey, cityConfig } = useCity();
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

  return (
    <div className="group bg-white rounded-3xl border border-zinc-200 overflow-hidden hover:border-zinc-400 hover:shadow-elevated transition-all duration-300 flex flex-col justify-between">
      
      {/* Top Media & Floating Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-white p-3 sm:p-4 flex items-center justify-center border-b border-zinc-100">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Safety Badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md shadow-sm ${
            isFiveStar 
              ? 'bg-black/90 text-white border border-zinc-700' 
              : 'bg-white/95 text-zinc-900 border border-zinc-200'
          }`}>
            <Shield className="w-3.5 h-3.5" />
            <span>{car.safetyRating.split('(')[0].trim()}</span>
          </div>
          
          {car.bodyType === 'EV' && (
            <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-white/90 text-black border border-zinc-200 backdrop-blur-md">
              <span>100% Electric</span>
            </div>
          )}
        </div>

        {/* Waiting Period Badge */}
        <div className="absolute top-3 right-3">
          <div className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/80 backdrop-blur-md text-white border border-white/10">
            <Clock className="w-3 h-3 text-zinc-300" />
            <span>{car.waitingPeriod.split('in')[0].trim()}</span>
          </div>
        </div>

        {/* Discount Ribbon Over Image (Bottom) */}
        {car.currentDiscount && car.discountAmount > 0 && (
          <div className="absolute bottom-3 left-3 right-3">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white/95 text-zinc-900 backdrop-blur-md border border-zinc-200 shadow-sm w-full">
              <Tag className="w-3.5 h-3.5 text-black shrink-0" />
              <span className="truncate">{car.currentDiscount}</span>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Brand & Body Type */}
          <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-1">
            <span className="uppercase tracking-wider">{car.brand} • {car.bodyType}</span>
            <span className="text-zinc-500 font-semibold">{car.seatingCapacity}</span>
          </div>

          {/* Car Name */}
          <h3 className="text-xl font-bold tracking-tight text-zinc-800 group-hover:text-black transition-colors">
            {car.name}
          </h3>

          <p className="text-xs text-zinc-500 line-clamp-1 mt-1 mb-4 font-normal">
            {car.tagline}
          </p>

          {/* On-Road Price Block */}
          <div className="bg-zinc-50 rounded-2xl p-3.5 border border-zinc-100 mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Est. On-Road Price ({cityConfig.name.split(' ')[0]})
              </span>
              <div className="flex items-center space-x-1 text-[10px] text-zinc-600 bg-white px-2 py-0.5 rounded-full border border-zinc-200">
                <LockOpen className="w-2.5 h-2.5 text-black" />
                <span>No Phone Required</span>
              </div>
            </div>
            
            <div className="flex items-baseline space-x-2">
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-black">
                {priceRange.displayRange}
              </span>
            </div>

            <div className="text-[10px] text-zinc-400 mt-1 flex items-center justify-between">
              <span>Ex-Showroom: {car.exShowroomPrice.display}</span>
              <span>Incl. RTO, Ins. & Taxes</span>
            </div>
          </div>

          {/* Quick Specs Pills */}
          <div className="grid grid-cols-2 gap-2 text-xs text-zinc-600 mb-5">
            <div className="flex items-center space-x-1.5 bg-zinc-100/70 px-2.5 py-1.5 rounded-xl">
              <Fuel className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
              <span className="truncate">{car.fuelTypes.join(' / ')}</span>
            </div>
            <div className="flex items-center space-x-1.5 bg-zinc-100/70 px-2.5 py-1.5 rounded-xl">
              <Sparkles className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
              <span className="truncate">{car.mileage.split('(')[0]}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 border-t border-zinc-100 flex items-center space-x-2.5">
          <Link
            to={`/car/${car.id}`}
            className="flex-1 inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-subtle group/btn"
          >
            <span>Decode Variants</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>

          <button
            onClick={toggleCompare}
            className={`p-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all flex items-center justify-center space-x-1.5 ${
              isCompared
                ? 'bg-zinc-900 text-white border-black'
                : 'bg-white hover:bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-300'
            }`}
            title={isCompared ? "Remove from comparison" : "Add to comparison"}
          >
            {isCompared ? (
              <>
                <Check className="w-4 h-4" />
                <span className="hidden sm:inline text-xs">Added</span>
              </>
            ) : (
              <>
                <GitCompare className="w-4 h-4" />
                <span className="hidden sm:inline text-xs">Compare</span>
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
