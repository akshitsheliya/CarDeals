import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  TrendingDown, 
  CheckCircle, 
  AlertCircle, 
  ArrowUpRight, 
  ChevronRight,
  ShieldAlert,
  Percent
} from 'lucide-react';
import { CARS_DATA } from '../data/carsData';
import { useCity } from '../context/CityContext';

export default function DiscountTicker() {
  const { cityConfig, formatRupees } = useCity();
  const [activeTab, setActiveTab] = useState('discounts'); // 'discounts' | 'waiting'

  // Sort cars by discount amount descending
  const carsByDiscount = [...CARS_DATA].sort((a, b) => b.discountAmount - a.discountAmount);

  // Sort cars by waiting period
  const carsByWaiting = [...CARS_DATA].sort((a, b) => {
    const isImmediateA = a.waitingPeriod.includes('Immediate');
    const isImmediateB = b.waitingPeriod.includes('Immediate');
    if (isImmediateA) return -1;
    if (isImmediateB) return 1;
    return 0;
  });

  return (
    <section id="waiting-periods" className="w-full my-16 pt-6">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-900 border border-zinc-200 mb-2">
            <TrendingDown className="w-3.5 h-3.5 text-black" />
            <span>REAL-TIME MARKET INTELLIGENCE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black">
            Monthly Deals & Waiting Period Tracker
          </h2>
          <p className="text-sm text-zinc-600 mt-1">
            Crowdsourced and dealer-audited incentives for {cityConfig.name}. Updated this week.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex items-center p-1 bg-zinc-100 rounded-2xl border border-zinc-200 shrink-0">
          <button
            onClick={() => setActiveTab('discounts')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'discounts'
                ? 'bg-black text-white shadow-subtle'
                : 'text-zinc-600 hover:text-black'
            }`}
          >
            Highest Cash Discounts
          </button>
          <button
            onClick={() => setActiveTab('waiting')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'waiting'
                ? 'bg-black text-white shadow-subtle'
                : 'text-zinc-600 hover:text-black'
            }`}
          >
            Delivery Waiting Times
          </button>
        </div>
      </div>

      {/* Main Table / Grid Container */}
      <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-subtle">
        
        {activeTab === 'discounts' ? (
          <div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold">Car Model</th>
                    <th className="py-3.5 px-4 font-semibold">Current Discount Offer</th>
                    <th className="py-3.5 px-4 font-semibold hidden sm:table-cell">Ex-Showroom Price</th>
                    <th className="py-3.5 px-4 font-semibold">Estimated Net Benefit</th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {carsByDiscount.map((car) => {
                    const hasDiscount = car.discountAmount > 0;
                    return (
                      <tr key={car.id} className="hover:bg-zinc-50/80 transition-colors">
                        
                        {/* Car Name & Thumbnail */}
                        <td className="py-4 px-4 sm:px-6">
                          <div className="flex items-center space-x-3">
                            <img
                              src={car.image}
                              alt={car.name}
                              className="w-12 h-10 object-cover rounded-xl border border-zinc-200 shrink-0"
                            />
                            <div>
                              <p className="font-bold text-black">{car.name}</p>
                              <span className="text-[11px] text-zinc-400">{car.brand} • {car.bodyType}</span>
                            </div>
                          </div>
                        </td>

                        {/* Current Offer Text */}
                        <td className="py-4 px-4">
                          {hasDiscount ? (
                            <span className="font-semibold text-zinc-900 bg-zinc-100 px-2.5 py-1 rounded-lg border border-zinc-200 text-xs">
                              {car.currentDiscount}
                            </span>
                          ) : (
                            <span className="text-zinc-500 italic text-xs">
                              {car.currentDiscount}
                            </span>
                          )}
                        </td>

                        {/* Ex Showroom */}
                        <td className="py-4 px-4 hidden sm:table-cell text-zinc-600 font-medium">
                          {car.exShowroomPrice.display}
                        </td>

                        {/* Net Benefit */}
                        <td className="py-4 px-4">
                          {hasDiscount ? (
                            <span className="font-extrabold text-black text-sm sm:text-base">
                              Up to {formatRupees(car.discountAmount)}
                            </span>
                          ) : (
                            <span className="text-zinc-400 font-medium text-xs">High Demand (No Cash Cut)</span>
                          )}
                        </td>

                        {/* Action Link */}
                        <td className="py-4 px-4 sm:px-6 text-right">
                          <Link
                            to={`/car/${car.id}`}
                            className="inline-flex items-center space-x-1 text-xs font-bold text-black hover:text-zinc-600 hover:underline"
                          >
                            <span>Inspect</span>
                            <ChevronRight className="w-4 h-4" />
                          </Link>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Insider negotiation footnote */}
            <div className="p-4 sm:p-5 bg-zinc-50 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-zinc-600 gap-2">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-black shrink-0" />
                <span>
                  <strong>AUTOPURE Negotiation Tip:</strong> Dealers regularly match third-party car insurance quotes, saving ₹15,000 to ₹35,000 on delivery day.
                </span>
              </div>
              <span className="text-[11px] text-zinc-400 font-medium">
                Audited for {cityConfig.name}
              </span>
            </div>
          </div>
        ) : (
          <div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold">Car Model</th>
                    <th className="py-3.5 px-4 font-semibold">Waiting Period ({cityConfig.name.split(' ')[0]})</th>
                    <th className="py-3.5 px-4 font-semibold hidden sm:table-cell">Fast Delivery Trims</th>
                    <th className="py-3.5 px-4 font-semibold">Delivery Outlook</th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold text-right">Variants</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {carsByWaiting.map((car) => {
                    const isImmediate = car.waitingPeriod.includes('Immediate');
                    return (
                      <tr key={car.id} className="hover:bg-zinc-50/80 transition-colors">
                        
                        {/* Car Model */}
                        <td className="py-4 px-4 sm:px-6">
                          <div className="flex items-center space-x-3">
                            <img
                              src={car.image}
                              alt={car.name}
                              className="w-12 h-10 object-cover rounded-xl border border-zinc-200 shrink-0"
                            />
                            <div>
                              <p className="font-bold text-black">{car.name}</p>
                              <span className="text-[11px] text-zinc-400">{car.fuelTypes.join(', ')}</span>
                            </div>
                          </div>
                        </td>

                        {/* Waiting Period */}
                        <td className="py-4 px-4">
                          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-zinc-100 text-black border border-zinc-200">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{car.waitingPeriod}</span>
                          </div>
                        </td>

                        {/* Fast delivery trims */}
                        <td className="py-4 px-4 hidden sm:table-cell text-xs text-zinc-600">
                          {car.variants[1]?.name || "Mid Trims Ready"}
                        </td>

                        {/* Outlook Badge */}
                        <td className="py-4 px-4">
                          {isImmediate ? (
                            <span className="inline-flex items-center space-x-1 text-xs font-semibold text-zinc-900 bg-zinc-100 px-2.5 py-1 rounded-lg">
                              <CheckCircle className="w-3.5 h-3.5 text-black" />
                              <span>Ready In Yard</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center space-x-1 text-xs font-semibold text-zinc-600">
                              <span>Production Backlog</span>
                            </span>
                          )}
                        </td>

                        {/* Action Link */}
                        <td className="py-4 px-4 sm:px-6 text-right">
                          <Link
                            to={`/car/${car.id}`}
                            className="inline-flex items-center space-x-1 text-xs font-bold text-black hover:text-zinc-600 hover:underline"
                          >
                            <span>Trims</span>
                            <ChevronRight className="w-4 h-4" />
                          </Link>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-4 sm:p-5 bg-zinc-50 border-t border-zinc-200 text-xs text-zinc-600">
              <p>
                ⚡ <strong>Production Tip:</strong> Choosing high-volume colors like White or Silver typically cuts waiting periods by 2-3 weeks across Indian dealerships.
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
