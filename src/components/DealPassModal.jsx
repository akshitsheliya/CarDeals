import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  CheckCircle2, 
  Copy, 
  Check, 
  QrCode, 
  MapPin, 
  Calendar, 
  Printer, 
  ArrowRight, 
  Tag, 
  LockOpen,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useDeal } from '../context/DealContext';
import { useCity } from '../context/CityContext';

export default function DealPassModal() {
  const { isOpen, activeCar, activeVariant, closeDealModal } = useDeal();
  const { cityConfig, calculateOnRoad, formatRupees } = useCity();

  const [hasGenerated, setHasGenerated] = useState(false);
  const [passCode, setPassCode] = useState('');
  const [copied, setCopied] = useState(false);

  // Reset pass when car changes
  useEffect(() => {
    if (isOpen) {
      setHasGenerated(false);
      setCopied(false);
      const randomToken = 'AP-2026-' + Math.random().toString(36).substring(2, 7).toUpperCase();
      setPassCode(randomToken);
    }
  }, [isOpen, activeCar]);

  if (!isOpen || !activeCar) return null;

  const currentVariant = activeVariant || activeCar.variants?.[0] || {
    name: 'Standard Variant',
    price: activeCar.exShowroomPrice.min,
    fuel: activeCar.fuelTypes[0] || 'Petrol'
  };

  const onRoadDetails = calculateOnRoad(
    currentVariant.price, 
    currentVariant.fuel, 
    null, 
    activeCar.discountAmount || 0
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(passCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Verified dealerships by selected city
  const cityDealerships = {
    delhi: [
      { name: "Apex Flagship Showroom", location: "Okhla Phase-III, New Delhi", rating: "4.9 ★ (1,420 Reviews)" },
      { name: "Central Metro Motors", location: "Connaught Place, Central Delhi", rating: "4.8 ★ (980 Reviews)" },
      { name: "North Gateway Hub", location: "Ring Road, Model Town", rating: "4.8 ★ (760 Reviews)" }
    ],
    mumbai: [
      { name: "Western Coast Motors", location: "Andheri West, Mumbai", rating: "4.9 ★ (1,850 Reviews)" },
      { name: "Harbour Auto Point", location: "Worli Sea Face, South Mumbai", rating: "4.8 ★ (1,120 Reviews)" },
      { name: "Suburban Wheels Centre", location: "Goregaon East, Mumbai", rating: "4.7 ★ (890 Reviews)" }
    ],
    bangalore: [
      { name: "Silicon City Auto Hub", location: "Indiranagar 100ft Road, Bangalore", rating: "4.9 ★ (2,100 Reviews)" },
      { name: "Tech Corridor Motorpark", location: "Outer Ring Road, Bellandur", rating: "4.8 ★ (1,340 Reviews)" },
      { name: "South City Landmark Showroom", location: "Jayanagar 4th Block, Bangalore", rating: "4.8 ★ (910 Reviews)" }
    ],
    hyderabad: [
      { name: "Cyberabad Flagship Arena", location: "Hitec City, Madhapur, Hyderabad", rating: "4.9 ★ (1,670 Reviews)" },
      { name: "Nizam Road Auto Gallery", location: "Banjara Hills Road No. 12", rating: "4.8 ★ (1,220 Reviews)" },
      { name: "Secunderabad City Hub", location: "SP Road, Secunderabad", rating: "4.7 ★ (850 Reviews)" }
    ],
    pune: [
      { name: "Deccan Express Wheels", location: "Senapati Bapat Road, Pune", rating: "4.9 ★ (1,350 Reviews)" },
      { name: "Koregaon Park Auto Lounge", location: "North Main Road, Pune", rating: "4.8 ★ (940 Reviews)" },
      { name: "Wakad Automotive Terminal", location: "Hinjewadi Link Road, Pune", rating: "4.8 ★ (820 Reviews)" }
    ],
    ahmedabad: [
      { name: "Sabarmati Prestige Motors", location: "SG Highway, Bodakdev, Ahmedabad", rating: "4.9 ★ (1,490 Reviews)" },
      { name: "Heritage City Wheels", location: "CG Road, Navrangpura, Ahmedabad", rating: "4.8 ★ (1,010 Reviews)" },
      { name: "Prahlad Nagar Prime Hub", location: "100ft Anandnagar Road, Ahmedabad", rating: "4.8 ★ (830 Reviews)" }
    ]
  };

  const activeCityKey = cityConfig.name?.toLowerCase().includes('mumbai') ? 'mumbai' :
                       cityConfig.name?.toLowerCase().includes('bangalore') ? 'bangalore' :
                       cityConfig.name?.toLowerCase().includes('hyderabad') ? 'hyderabad' :
                       cityConfig.name?.toLowerCase().includes('pune') ? 'pune' :
                       cityConfig.name?.toLowerCase().includes('ahmedabad') ? 'ahmedabad' : 'delhi';

  const partnerShowrooms = cityDealerships[activeCityKey] || cityDealerships.delhi;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-zinc-200 my-auto max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Close Button - Sticky/Floating */}
        <button
          onClick={closeDealModal}
          className="absolute top-3.5 right-3.5 z-30 p-2 text-zinc-500 hover:text-black rounded-full bg-white/90 hover:bg-zinc-100 backdrop-blur-sm border border-zinc-200 transition-colors shadow-sm"
          title="Close Deal Locker"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-6 md:p-7">
          {!hasGenerated ? (
            /* STEP 1: CONFIRMATION SCREEN */
            <div>
              
              <div className="flex items-center space-x-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-black text-white">
                  ANONYMOUS DEAL LOCKER
                </span>
                <span className="text-xs font-semibold text-zinc-500">
                  Zero Spam Guarantee
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-black mb-1.5 pr-8">
                Lock Your Price on {activeCar.name}
              </h3>
              
              <p className="text-xs text-zinc-600 mb-4 leading-relaxed">
                Generate an anonymous, pre-audited Deal Pass. Present it at authorized dealerships in <strong>{cityConfig.name}</strong> to claim this exact discounted on-road price without having your phone number spammed by 20 sales telecallers.
              </p>

              {/* Selected Car Summary Card */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-3.5 mb-4 flex items-center space-x-3.5">
                <img
                  src={activeCar.image}
                  alt={activeCar.name}
                  className="w-16 h-14 sm:w-20 sm:h-16 object-cover rounded-xl border border-zinc-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">
                    {activeCar.brand}
                  </span>
                  <h4 className="text-sm sm:text-base font-extrabold text-black truncate">
                    {activeCar.name} — {currentVariant.name}
                  </h4>
                  <div className="flex items-baseline space-x-2 mt-0.5">
                    <span className="text-base sm:text-lg font-black text-black">
                      {onRoadDetails.formattedTotalExact}
                    </span>
                    <span className="text-[11px] text-zinc-500">On-Road ({cityConfig.name.split(' ')[0]})</span>
                  </div>
                </div>
              </div>

              {/* Perks Checklist */}
              <div className="space-y-2 mb-5 text-xs font-semibold text-zinc-700 bg-zinc-100/70 p-3.5 rounded-2xl border border-zinc-200">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-black shrink-0" />
                  <span>Locked quote includes festive benefit of {formatRupees(activeCar.discountAmount || 35000)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <LockOpen className="w-4 h-4 text-black shrink-0" />
                  <span>No phone number, email, or OTP needed to generate this pass</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-black shrink-0" />
                  <span>Honored by 3 verified partner dealerships in {cityConfig.name}</span>
                </div>
              </div>

              {/* Generate Action Button */}
              <button
                onClick={() => setHasGenerated(true)}
                className="w-full inline-flex items-center justify-center space-x-2 py-3 px-6 bg-black hover:bg-zinc-800 text-white rounded-2xl text-xs sm:text-sm font-extrabold transition-all shadow-subtle group"
              >
                <span>Generate My Anonymous Deal Pass</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

            </div>
          ) : (
            /* STEP 2: APPLE WALLET STYLE DIGITAL DEAL TICKET */
            <div>
              
              {/* Ticket Header */}
              <div className="text-center mb-3">
                <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center mx-auto mb-1 shadow-sm">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-base sm:text-lg font-black text-black pr-6 pl-6">
                  Anonymous Deal Pass Issued
                </h3>
                <p className="text-[10px] sm:text-[11px] text-zinc-500 mt-0.5">
                  Save or screenshot this boarding pass. Show it at the partner showroom desk.
                </p>
              </div>

              {/* The Digital Boarding Pass Container */}
              <div className="bg-black text-white rounded-2xl p-3.5 sm:p-4 relative overflow-hidden shadow-2xl mb-3 border border-zinc-800">
                
                {/* Top Notch Cutouts (Boarding pass feel) */}
                <div className="absolute top-0 right-10 w-4 h-2 bg-white rounded-b-full pointer-events-none" />
                <div className="absolute top-0 left-10 w-4 h-2 bg-white rounded-b-full pointer-events-none" />

                {/* Pass Header */}
                <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800">
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400 block">
                      AUTOPURE VERIFIED DEAL PASS
                    </span>
                    <span className="text-sm sm:text-base font-black text-white">
                      {activeCar.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] font-mono text-zinc-400 block uppercase">PASS TOKEN</span>
                    <span className="text-xs sm:text-sm font-mono font-black text-white tracking-wider">
                      {passCode}
                    </span>
                  </div>
                </div>

                {/* Pass Details Body */}
                <div className="py-2.5 space-y-1.5 text-xs border-b border-zinc-800">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Trim / Variant:</span>
                    <span className="font-bold text-white text-right">{currentVariant.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Registration Metro:</span>
                    <span className="font-bold text-white">{cityConfig.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Locked Festive Benefit:</span>
                    <span className="font-bold text-white">{formatRupees(activeCar.discountAmount || 35000)}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-zinc-800 text-xs sm:text-sm">
                    <span className="font-bold text-zinc-300">Guaranteed On-Road:</span>
                    <span className="font-black text-white text-sm sm:text-base">{onRoadDetails.formattedTotalExact}</span>
                  </div>
                </div>

                {/* Barcode & Validity */}
                <div className="pt-2.5 flex items-center justify-between">
                  <div>
                    <span className="text-[8px] font-mono text-zinc-500 block uppercase">BARCODE SANCTION</span>
                    <p className="font-mono text-[10px] tracking-widest text-zinc-400 mt-0.5">
                      |||| || |||||| | |||| ||| |||| |
                    </p>
                  </div>
                  <div className="text-right text-[10px] text-zinc-400">
                    <span>Valid for 14 Days</span>
                  </div>
                </div>

              </div>

              {/* Verified Partner Showrooms List */}
              <div className="mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-black block mb-1.5 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Honored at These 3 Showrooms in {cityConfig.name.split(' ')[0]}:</span>
                </span>

                <div className="space-y-1">
                  {partnerShowrooms.map((dealer, idx) => (
                    <div 
                      key={idx}
                      className="p-2 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-between text-xs"
                    >
                      <div className="pr-2 min-w-0">
                        <p className="font-bold text-black truncate">{dealer.name}</p>
                        <p className="text-[10px] sm:text-[11px] text-zinc-500 truncate">{dealer.location}</p>
                      </div>
                      <span className="text-[10px] font-bold text-zinc-700 bg-white px-2 py-0.5 rounded-md border border-zinc-200 shrink-0">
                        {dealer.rating}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex items-center space-x-2.5 pt-0.5">
                <button
                  onClick={handleCopy}
                  className="flex-1 inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-zinc-100 hover:bg-zinc-200 text-black rounded-xl text-xs font-bold transition-all border border-zinc-200"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Pass Token Copied!' : 'Copy Pass Token'}</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center space-x-1.5 py-2.5 px-3.5 bg-black text-white hover:bg-zinc-800 rounded-xl text-xs font-bold transition-all shadow-subtle shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Ticket</span>
                </button>
              </div>

            </div>
          )}
        </div>

      </div>

    </div>
  );
}
