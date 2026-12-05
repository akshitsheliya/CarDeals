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
    <section id="waiting-periods" className="w-full my-14 pt-4">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 mb-2">
            <TrendingDown className="w-3.5 h-3.5 text-emerald-600" />
            <span>Real-Time Market Intelligence</span>
          </div>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900">
            Monthly Deals & Waiting Period Tracker
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Crowdsourced and dealer-audited incentives for {cityConfig.name}. Updated this week.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200/80 shrink-0">
          <button
            onClick={() => setActiveTab('discounts')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'discounts'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Highest Cash Discounts
          </button>
          <button
            onClick={() => setActiveTab('waiting')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'waiting'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Delivery Waiting Times
          </button>
        </div>
      </div>

      {/* Main Table / Grid Container */}
      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
        
        {activeTab === 'discounts' ? (
          <div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50/80 border-b border-slate-200/80 text-slate-500 uppercase tracking-wider text-xs">
                  <tr>
                    <th className="py-3.5 px-5 sm:px-6 font-semibold">Car Model</th>
                    <th className="py-3.5 px-4 font-semibold">Current Discount Offer</th>
                    <th className="py-3.5 px-4 font-semibold hidden sm:table-cell">Ex-Showroom Price</th>
                    <th className="py-3.5 px-4 font-semibold">Estimated Net Benefit</th>
                    <th className="py-3.5 px-5 sm:px-6 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {carsByDiscount.map((car) => {
                    const hasDiscount = car.discountAmount > 0;
                    return (
                      <tr key={car.id} className="hover:bg-slate-50/70 transition-colors">
                        
                        {/* Car Name & Thumbnail */}
                        <td className="py-4 px-5 sm:px-6">
                          <div className="flex items-center space-x-3">
                            <img
                              src={car.image}
                              alt={car.name}
                              className="w-14 h-10 bg-white p-1 object-contain rounded-xl border border-slate-200/80 shrink-0"
                            />
                            <div>
                              <p className="font-bold text-slate-900">{car.name}</p>
                              <span className="text-xs text-slate-500">{car.brand} · {car.bodyType}</span>
                            </div>
                          </div>
                        </td>

                        {/* Current Offer Text */}
                        <td className="py-4 px-4">
                          {hasDiscount ? (
                            <span className="inline-block font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200/70 text-xs">
                              {car.currentDiscount}
                            </span>
                          ) : (
                            <span className="text-slate-500 text-xs">
                              {car.currentDiscount}
                            </span>
                          )}
                        </td>

                        {/* Ex Showroom */}
                        <td className="py-4 px-4 hidden sm:table-cell text-slate-600 font-medium text-sm">
                          {car.exShowroomPrice.display}
                        </td>

                        {/* Net Benefit */}
                        <td className="py-4 px-4">
                          {hasDiscount ? (
                            <span className="font-bold text-emerald-700 text-sm sm:text-base">
                              Up to {formatRupees(car.discountAmount)}
                            </span>
                          ) : (
                            <span className="text-slate-400 font-medium text-xs">High Demand (No Cash Cut)</span>
                          )}
                        </td>

                        {/* Action Link */}
                        <td className="py-4 px-5 sm:px-6 text-right">
                          <Link
                            to={`/car/${car.id}`}
                            className="inline-flex items-center space-x-1 text-xs sm:text-sm font-semibold text-slate-900 hover:text-slate-600 hover:underline"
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
            <div className="p-4 sm:p-5 bg-slate-50/70 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm text-slate-600 gap-2">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-slate-700 shrink-0" />
                <span>
                  <strong className="text-slate-900">Negotiation Tip:</strong> Dealers regularly match third-party car insurance quotes, saving ₹15,000 to ₹35,000 on delivery day.
                </span>
              </div>
              <span className="text-xs text-slate-400 font-medium shrink-0">
                Audited for {cityConfig.name}
              </span>
            </div>
          </div>
        ) : (
          <div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50/80 border-b border-slate-200/80 text-slate-500 uppercase tracking-wider text-xs">
                  <tr>
                    <th className="py-3.5 px-5 sm:px-6 font-semibold">Car Model</th>
                    <th className="py-3.5 px-4 font-semibold">Waiting Period ({cityConfig.name.split(' ')[0]})</th>
                    <th className="py-3.5 px-4 font-semibold hidden sm:table-cell">Fast Delivery Trims</th>
                    <th className="py-3.5 px-4 font-semibold">Delivery Outlook</th>
                    <th className="py-3.5 px-5 sm:px-6 font-semibold text-right">Variants</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {carsByWaiting.map((car) => {
                    const isImmediate = car.waitingPeriod.includes('Immediate');
                    return (
                      <tr key={car.id} className="hover:bg-slate-50/70 transition-colors">
                        
                        {/* Car Model */}
                        <td className="py-4 px-5 sm:px-6">
                          <div className="flex items-center space-x-3">
                            <img
                              src={car.image}
                              alt={car.name}
                              className="w-14 h-10 bg-white p-1 object-contain rounded-xl border border-slate-200/80 shrink-0"
                            />
                            <div>
                              <p className="font-bold text-slate-900">{car.name}</p>
                              <span className="text-xs text-slate-500">{car.fuelTypes.join(', ')}</span>
                            </div>
                          </div>
                        </td>

                        {/* Waiting Period */}
                        <td className="py-4 px-4">
                          <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                            isImmediate
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                              : 'bg-amber-50 text-amber-700 border-amber-200/80'
                          }`}>
                            <Clock className="w-3.5 h-3.5" />
                            <span>{car.waitingPeriod}</span>
                          </div>
                        </td>

                        {/* Fast delivery trims */}
                        <td className="py-4 px-4 hidden sm:table-cell text-xs sm:text-sm text-slate-600">
                          {car.variants[1]?.name || "Mid Trims Ready"}
                        </td>

                        {/* Outlook Badge */}
                        <td className="py-4 px-4">
                          {isImmediate ? (
                            <span className="inline-flex items-center space-x-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/70">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Ready In Yard</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center space-x-1 text-xs font-medium text-slate-600">
                              <span>Production Backlog</span>
                            </span>
                          )}
                        </td>

                        {/* Action Link */}
                        <td className="py-4 px-5 sm:px-6 text-right">
                          <Link
                            to={`/car/${car.id}`}
                            className="inline-flex items-center space-x-1 text-xs sm:text-sm font-semibold text-slate-900 hover:text-slate-600 hover:underline"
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

            <div className="p-4 sm:p-5 bg-slate-50/70 border-t border-slate-200/80 text-xs sm:text-sm text-slate-600">
              <p>
                <strong className="text-slate-900">Production Tip:</strong> Choosing high-volume colors like White or Silver typically cuts waiting periods by 2–3 weeks across Indian dealerships.
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
