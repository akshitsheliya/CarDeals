import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export default function NativeAdBanner() {
  const [applied, setApplied] = useState(false);

  return (
    <div className="w-full my-12 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-subtle hover:border-zinc-300 transition-all duration-200 relative overflow-hidden">
      
      {/* Background aesthetic grid / subtle accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-50 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 opacity-70" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left: Content */}
        <div className="max-w-2xl">
          <div className="flex items-center space-x-2.5 mb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 px-2 py-0.5 rounded border border-zinc-200 bg-zinc-50">
              SPONSORED
            </span>
            <div className="flex items-center space-x-1 text-xs text-zinc-500 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-zinc-700" />
              <span>Verified Banking Partner • 0 Dealer Calls</span>
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-black mb-2">
            Pre-Approved Car Loan at 8.4% Fixed ROI. 
            <span className="text-zinc-500 font-normal"> In-principle approval in 60 seconds.</span>
          </h3>
          
          <p className="text-sm text-zinc-600 leading-relaxed mb-4">
            Bypass dealer loan commissions that add ₹30,000 to ₹70,000 to your loan. Zero processing fee on electric & hybrid vehicles this month. No sales agent follow-ups.
          </p>

          {/* Quick Perks Checklist */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-zinc-700">
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-black" />
              <span>Zero Prepayment Penalty</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-black" />
              <span>100% On-Road Funding Available</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-black" />
              <span>Instant CIBIL Soft Check (No Score Drop)</span>
            </div>
          </div>
        </div>

        {/* Right: CTA Interactive Box */}
        <div className="lg:text-right flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-3">
          <div className="text-left lg:text-right">
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium block">
              Estimated EMI from
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black">
              ₹1,499<span className="text-xs font-normal text-zinc-500"> / Lakh</span>
            </span>
          </div>

          <button
            onClick={() => setApplied(true)}
            disabled={applied}
            className={`inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all shadow-subtle ${
              applied
                ? 'bg-zinc-100 text-zinc-600 border border-zinc-200 cursor-default'
                : 'bg-black text-white hover:bg-zinc-800 hover:shadow-elevated active:scale-98'
            }`}
          >
            {applied ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-black" />
                <span>Eligibility Link Sent to Session</span>
              </>
            ) : (
              <>
                <span>Check Pre-Approved Limit</span>
                <ArrowUpRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
