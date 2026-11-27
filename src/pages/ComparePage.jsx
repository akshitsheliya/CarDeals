import React, { useState, useEffect } from 'react';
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
  RotateCcw
} from 'lucide-react';
import { CARS_DATA } from '../data/carsData';
import { useCompare } from '../context/CompareContext';
import { useCity } from '../context/CityContext';

export default function ComparePage() {
  const { comparedCars, removeFromCompare, addToCompare, clearCompare } = useCompare();
  const { calculateCarRange, cityConfig, formatRupees } = useCity();
  const [searchParams] = useSearchParams();

  // Handle URL query parameters (e.g. ?car1=tata-nexon&car2=hyundai-creta)
  useEffect(() => {
    const car1Id = searchParams.get('car1');
    const car2Id = searchParams.get('car2');

    if (car1Id) {
      const car1 = CARS_DATA.find((c) => c.id === car1Id);
      if (car1) addToCompare(car1);
    }
    if (car2Id) {
      const car2 = CARS_DATA.find((c) => c.id === car2Id);
      if (car2) addToCompare(car2);
    }
  }, [searchParams]);

  // If less than 2 cars in comparison, provide a dropdown to easily add cars
  const [selectedToAdd, setSelectedToAdd] = useState('');

  const handleAddCar = (e) => {
    const carId = e.target.value;
    if (!carId) return;
    const targetCar = CARS_DATA.find((c) => c.id === carId);
    if (targetCar) {
      addToCompare(targetCar);
      setSelectedToAdd('');
    }
  };

  // If user navigated directly with 0 cars and no params, show initial 2 cars
  const displayedCars = comparedCars.length > 0 
    ? comparedCars 
    : [CARS_DATA[0], CARS_DATA[1]]; // Nexon vs XUV700 as default comparison

  const availableToAdd = CARS_DATA.filter((car) => !displayedCars.some((c) => c.id === car.id));

  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-24">
      
      {/* Top Header */}
      <div className="bg-white border-b border-zinc-200 sticky top-16 sm:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link
            to="/#car-grid"
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold text-zinc-600 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Catalog</span>
          </Link>

          <div className="flex items-center space-x-3">
            <span className="text-xs text-zinc-500 hidden sm:inline">
              Comparing in <strong className="text-black">{cityConfig.name}</strong>
            </span>
            {displayedCars.length > 0 && (
              <button
                onClick={clearCompare}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-zinc-600 hover:text-black hover:bg-zinc-100 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Title & Add Car Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-900 border border-zinc-200 mb-2">
              <GitCompare className="w-3.5 h-3.5 text-black" />
              <span>SIDE-BY-SIDE MATRIX</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black">
              Compare New Cars Without Bias
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Real-world on-road prices, 5-year running costs, and NCAP safety scores decoded side-by-side.
            </p>
          </div>

          {/* Add more car dropdown */}
          {displayedCars.length < 3 && availableToAdd.length > 0 && (
            <div className="flex items-center space-x-2">
              <select
                value={selectedToAdd}
                onChange={handleAddCar}
                className="px-4 py-2.5 bg-white border border-zinc-300 rounded-2xl text-xs sm:text-sm font-semibold text-black focus:outline-none focus:border-black shadow-subtle"
              >
                <option value="">+ Add Car to Compare...</option>
                {availableToAdd.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.exShowroomPrice.display})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* COMPARISON MATRIX TABLE */}
        <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-elevated">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              
              {/* Header: Car Cards */}
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50">
                  <th className="p-6 w-1/4 text-xs font-bold uppercase tracking-wider text-zinc-400 align-top">
                    Features & Specifications
                  </th>
                  {displayedCars.map((car) => {
                    const priceRange = calculateCarRange(car);
                    return (
                      <th key={car.id} className="p-6 w-1/4 align-top">
                        <div className="flex flex-col justify-between h-full">
                          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-3 bg-zinc-100 border border-zinc-200">
                            <img
                              src={car.image}
                              alt={car.name}
                              className="w-full h-full object-cover"
                            />
                            {displayedCars.length > 1 && (
                              <button
                                onClick={() => removeFromCompare(car.id)}
                                className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 hover:bg-black text-white transition-colors"
                                title="Remove car"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          <div className="text-xs text-zinc-400 font-semibold uppercase">{car.brand}</div>
                          <h3 className="text-lg font-extrabold text-black">{car.name}</h3>
                          
                          <div className="mt-2 bg-white rounded-xl p-3 border border-zinc-200">
                            <span className="text-[10px] text-zinc-400 uppercase font-semibold block">
                              Est. On-Road ({cityConfig.name.split(' ')[0]})
                            </span>
                            <span className="text-base font-extrabold text-black">
                              {priceRange.displayRange}
                            </span>
                          </div>

                          <Link
                            to={`/car/${car.id}`}
                            className="mt-3 inline-flex items-center justify-center space-x-1 px-3 py-2 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition-colors"
                          >
                            <span>Decode Trims</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              {/* Rows */}
              <tbody className="divide-y divide-zinc-100 text-xs sm:text-sm">
                
                {/* 1. NCAP Safety Rating */}
                <tr className="hover:bg-zinc-50/50">
                  <td className="p-5 font-bold text-zinc-700 bg-zinc-50/50 flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-black" />
                    <span>Safety Rating</span>
                  </td>
                  {displayedCars.map((car) => (
                    <td key={car.id} className="p-5">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-zinc-100 text-black border border-zinc-200">
                        {car.safetyRating}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* 2. Body Silhouette */}
                <tr className="hover:bg-zinc-50/50">
                  <td className="p-5 font-bold text-zinc-700 bg-zinc-50/50">
                    Body Style & Seating
                  </td>
                  {displayedCars.map((car) => (
                    <td key={car.id} className="p-5 font-semibold text-black">
                      {car.bodyType} • {car.seatingCapacity}
                    </td>
                  ))}
                </tr>

                {/* 3. Fuel & Powertrains */}
                <tr className="hover:bg-zinc-50/50">
                  <td className="p-5 font-bold text-zinc-700 bg-zinc-50/50 flex items-center space-x-2">
                    <Fuel className="w-4 h-4 text-black" />
                    <span>Available Fuels</span>
                  </td>
                  {displayedCars.map((car) => (
                    <td key={car.id} className="p-5 text-zinc-700">
                      {car.fuelTypes.join(', ')}
                    </td>
                  ))}
                </tr>

                {/* 4. Mileage / Range */}
                <tr className="hover:bg-zinc-50/50">
                  <td className="p-5 font-bold text-zinc-700 bg-zinc-50/50">
                    Mileage / Driving Range
                  </td>
                  {displayedCars.map((car) => (
                    <td key={car.id} className="p-5 font-bold text-black">
                      {car.mileage}
                    </td>
                  ))}
                </tr>

                {/* 5. Boot Space & Ground Clearance */}
                <tr className="hover:bg-zinc-50/50">
                  <td className="p-5 font-bold text-zinc-700 bg-zinc-50/50">
                    Boot & Ground Clearance
                  </td>
                  {displayedCars.map((car) => (
                    <td key={car.id} className="p-5 text-zinc-700">
                      {car.bootSpace} • {car.groundClearance}
                    </td>
                  ))}
                </tr>

                {/* 6. Current Waiting Period */}
                <tr className="hover:bg-zinc-50/50">
                  <td className="p-5 font-bold text-zinc-700 bg-zinc-50/50 flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-black" />
                    <span>Waiting Period</span>
                  </td>
                  {displayedCars.map((car) => (
                    <td key={car.id} className="p-5">
                      <span className="font-semibold text-zinc-900 bg-zinc-100 px-2.5 py-1 rounded-lg text-xs">
                        {car.waitingPeriod}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* 7. Current Discount Scheme */}
                <tr className="hover:bg-zinc-50/50">
                  <td className="p-5 font-bold text-zinc-700 bg-zinc-50/50 flex items-center space-x-2">
                    <Tag className="w-4 h-4 text-black" />
                    <span>Festive Incentive</span>
                  </td>
                  {displayedCars.map((car) => (
                    <td key={car.id} className="p-5 font-semibold text-zinc-800">
                      {car.currentDiscount}
                    </td>
                  ))}
                </tr>

                {/* 8. 5-Year True Running Cost */}
                <tr className="hover:bg-zinc-50/50">
                  <td className="p-5 font-bold text-zinc-700 bg-zinc-50/50">
                    5-Year Estimated TCO
                  </td>
                  {displayedCars.map((car) => (
                    <td key={car.id} className="p-5">
                      <p className="font-extrabold text-black text-base">
                        {formatRupees(car.fiveYearCost.totalFiveYearRunning)}
                      </p>
                      <span className="text-[11px] text-zinc-400">
                        (~{formatRupees(Math.round(car.fiveYearCost.annualEstimate / 12))}/mo)
                      </span>
                    </td>
                  ))}
                </tr>

                {/* 9. Recommended VFM Variant */}
                <tr className="hover:bg-zinc-50/50 bg-zinc-50/30">
                  <td className="p-5 font-bold text-zinc-700 bg-zinc-50/50 flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-black" />
                    <span>AI Recommended Trim</span>
                  </td>
                  {displayedCars.map((car) => {
                    const vfm = car.variants.find((v) => v.isVFM) || car.variants[1];
                    return (
                      <td key={car.id} className="p-5">
                        <div className="bg-white p-3 rounded-xl border border-zinc-200">
                          <span className="text-[10px] font-bold uppercase text-black bg-zinc-100 px-2 py-0.5 rounded">
                            {vfm.name}
                          </span>
                          <p className="text-xs text-zinc-600 mt-1.5 font-normal">
                            {vfm.aiDecoderNote}
                          </p>
                        </div>
                      </td>
                    );
                  })}
                </tr>

              </tbody>
            </table>
          </div>

        </div>

      </div>

    </div>
  );
}
