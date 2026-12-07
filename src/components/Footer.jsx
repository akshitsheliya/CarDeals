import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-zinc-200 mt-20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Manifesto Box */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>The Zero Spam Pledge</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
              We never sell your phone number to 20 dealerships.
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Traditional auto portals monetize your personal contact information as lead generation. AUTOPURE gives you 100% unrestricted access to accurate on-road prices, variant breakdowns, and 5-year running costs without holding you hostage for an OTP.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <Link
              to="/cars"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 bg-slate-900 text-white hover:bg-slate-800 rounded-xl text-sm font-semibold transition-all shadow-sm"
            >
              <span>Explore All Cars</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 text-xs sm:text-sm">
          <div>
            <p className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] mb-4">
              Explore Cars
            </p>
            <ul className="space-y-2.5 text-zinc-600">
              <li><Link to="/brands" className="font-bold text-zinc-900 hover:text-black transition-colors">All Brands in India (38)</Link></li>
              <li><Link to="/dealers" className="font-bold text-zinc-900 hover:text-black transition-colors">Authorised Car Dealers</Link></li>
              <li><Link to="/car/tata-nexon" className="hover:text-black transition-colors">Tata Nexon</Link></li>
              <li><Link to="/car/mahindra-xuv700" className="hover:text-black transition-colors">Mahindra XUV700</Link></li>
              <li><Link to="/car/hyundai-creta" className="hover:text-black transition-colors">Hyundai Creta</Link></li>
              <li><Link to="/car/tata-punch-ev" className="hover:text-black transition-colors">Tata Punch EV</Link></li>
              <li><Link to="/car/toyota-hyryder" className="hover:text-black transition-colors">Toyota Hyryder</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-black uppercase tracking-wider text-[11px] mb-4">
              Intelligence Tools
            </p>
            <ul className="space-y-2.5 text-zinc-600">
              <li><a href="#ai-matchmaker" className="hover:text-black transition-colors">AI Car Matchmaker</a></li>
              <li><Link to="/compare" className="hover:text-black transition-colors">3-Way Car Comparison</Link></li>
              <li><a href="#waiting-periods" className="hover:text-black transition-colors">Waiting Period Tracker</a></li>
              <li><a href="#ticker-deals" className="hover:text-black transition-colors">Festive Discount Index</a></li>
              <li><Link to="/car/tata-punch-ev#running-cost" className="hover:text-black transition-colors">5-Year TCO Calculator</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-black uppercase tracking-wider text-[11px] mb-4">
              Major Metros
            </p>
            <ul className="space-y-2.5 text-zinc-600">
              <li><span className="hover:text-black cursor-pointer">Delhi NCT (0% EV RTO)</span></li>
              <li><span className="hover:text-black cursor-pointer">Mumbai (MH RTO Slabs)</span></li>
              <li><span className="hover:text-black cursor-pointer">Bangalore (KA Road Tax)</span></li>
              <li><span className="hover:text-black cursor-pointer">Hyderabad (TG Tax)</span></li>
              <li><span className="hover:text-black cursor-pointer">Ahmedabad (GJ Slabs)</span></li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-black uppercase tracking-wider text-[11px] mb-4">
              AUTOPURE.
            </p>
            <p className="text-xs text-zinc-500 leading-relaxed mb-3">
              Designed with Apple & Tesla monochrome minimalism. Engineered for discerning Indian car buyers.
            </p>
            <div className="flex items-center space-x-2 text-xs font-semibold text-zinc-700">
              <span>Bharat NCAP Audited</span>
              <span>•</span>
              <span>v2.4 Live</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-black tracking-tightest">AUTOPURE.</span>
            <span>© {new Date().getFullYear()} AUTOPURE Platforms India. All rights reserved.</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-black transition-colors">Privacy Manifesto</a>
            <a href="#" className="hover:text-black transition-colors">RTO Tax Methodology</a>
            <a href="#" className="hover:text-black transition-colors">Editorial Integrity</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
