import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight,
  Shield, 
  Clock, 
  Tag, 
  Sparkles, 
  CheckCircle2, 
  Fuel, 
  Sliders, 
  Calculator, 
  AlertTriangle, 
  Check, 
  GitCompare, 
  Share2, 
  ThumbsUp, 
  ThumbsDown,
  Info,
  Zap,
  TrendingUp,
  MapPin,
  ChevronDown,
  ChevronRight,
  LockOpen,
  ArrowUpRight,
  ShieldCheck,
  CircleDollarSign,
  Gauge,
  Layers,
  SlidersHorizontal,
  CarFront,
  ExternalLink
} from 'lucide-react';
import { CARS_DATA } from '../data/carsData';
import { useCity } from '../context/CityContext';
import { useCompare } from '../context/CompareContext';
import { useDeal } from '../context/DealContext';

function CarDetailsCityPopover({ currentCityName, citiesList, onSelectCity }) {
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
        className="flex items-center space-x-1.5 px-3 py-1.5 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-xl text-xs font-bold text-black focus:outline-none focus:border-black cursor-pointer shadow-subtle transition-all"
      >
        <MapPin className="w-3.5 h-3.5 text-black" />
        <span>{currentCityName.split(' ')[0]}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1.5 w-60 bg-white border border-zinc-300 rounded-2xl shadow-2xl z-50 p-2 max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 px-2 py-1">
            Select City for Taxes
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

export default function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { calculateOnRoad, calculateCarRange, cityConfig, citiesList, setSelectedCityKey, formatRupees, formatLakh } = useCity();
  const { addToCompare, isInCompare } = useCompare();
  const { openDealModal } = useDeal();

  // Find car by id
  const car = CARS_DATA.find((c) => c.id === id);

  // If car not found
  if (!car) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h2 className="text-3xl font-extrabold text-black mb-2">Car Model Not Found</h2>
        <p className="text-sm text-zinc-500 mb-6">The requested car model could not be found in the AUTOPURE database.</p>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3.5 bg-black text-white rounded-2xl text-sm font-semibold hover:bg-zinc-800 transition-colors shadow-subtle"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to New Cars Catalog</span>
        </Link>
      </div>
    );
  }

  // Active exterior color
  const [selectedColor, setSelectedColor] = useState(car.colors?.[0] || { name: "Default Finish", hex: "#FFFFFF" });

  // Active variant state
  const defaultVariant = car.variants.find((v) => v.isVFM) || car.variants[1] || car.variants[0];
  const [selectedVariantId, setSelectedVariantId] = useState(defaultVariant.id);
  const activeVariant = car.variants.find((v) => v.id === selectedVariantId) || car.variants[0];

  // Variant Filters
  const [fuelFilter, setFuelFilter] = useState('All');
  const [transmissionFilter, setTransmissionFilter] = useState('All');

  // Filtered variants
  const filteredVariants = useMemo(() => {
    return car.variants.filter((variant) => {
      if (fuelFilter !== 'All' && variant.fuel !== fuelFilter) return false;
      if (transmissionFilter !== 'All') {
        const isAuto = variant.transmission.toLowerCase().includes('auto') || variant.transmission.toLowerCase().includes('dca');
        if (transmissionFilter === 'Automatic' && !isAuto) return false;
        if (transmissionFilter === 'Manual' && isAuto) return false;
      }
      return true;
    });
  }, [car.variants, fuelFilter, transmissionFilter]);

  // City override for On-Road price calculation card
  const [receiptCityKey, setReceiptCityKey] = useState(cityConfig.name ? Object.keys(citiesList).find(k => citiesList[k]?.name === cityConfig.name) || 'delhi' : 'delhi');

  // Calculate detailed on-road price for selected variant
  const onRoadDetails = useMemo(() => {
    return calculateOnRoad(activeVariant.price, activeVariant.fuel, null, car.discountAmount || 0);
  }, [activeVariant.price, activeVariant.fuel, car.discountAmount, calculateOnRoad, cityConfig]);

  // EMI Calculator State
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(5);

  // EMI Calculation Math
  const emiCalculation = useMemo(() => {
    const totalOnRoad = onRoadDetails.totalOnRoad;
    const downPaymentAmount = Math.round((totalOnRoad * downPaymentPercent) / 100);
    const loanPrincipal = Math.max(0, totalOnRoad - downPaymentAmount);
    
    const monthlyRate = (interestRate / 12) / 100;
    const totalMonths = tenureYears * 12;

    let monthlyEmi = 0;
    if (loanPrincipal > 0 && monthlyRate > 0) {
      monthlyEmi = Math.round(
        (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1)
      );
    }

    const totalRepayment = monthlyEmi * totalMonths;
    const totalInterest = Math.max(0, totalRepayment - loanPrincipal);

    return {
      downPaymentAmount,
      loanPrincipal,
      monthlyEmi,
      totalInterest,
      totalRepayment
    };
  }, [onRoadDetails.totalOnRoad, downPaymentPercent, interestRate, tenureYears]);

  // 5-Year True Cost of Ownership (TCO) Calculator State
  const [monthlyKm, setMonthlyKm] = useState(1200);

  // 5-Year Dynamic Cost Math based on monthly KM slider & variant fuel
  const tcoCalculation = useMemo(() => {
    const totalKmIn5Years = monthlyKm * 60;
    
    // Cost per km calculation
    let costPerKm = car.fiveYearCost?.fuelCostPerKm || 5.8;
    const fuelLower = (activeVariant.fuel || '').toLowerCase();
    
    if (fuelLower.includes('ev') || fuelLower.includes('electric')) {
      costPerKm = 1.25; // ₹1.25/km for electric
    } else if (fuelLower.includes('diesel')) {
      costPerKm = 4.60; // ₹4.60/km for diesel
    } else if (fuelLower.includes('hybrid')) {
      costPerKm = 3.80; // ₹3.80/km for strong hybrid
    } else if (fuelLower.includes('cng')) {
      costPerKm = 2.90; // ₹2.90/km for CNG
    }

    const estimatedFuelCost = Math.round(totalKmIn5Years * costPerKm);
    
    // Service & Maintenance cost scales slightly with high mileage
    const baseService = car.fiveYearCost?.serviceCost || 45000;
    const mileageMultiplier = totalKmIn5Years / 60000;
    const estimatedServiceCost = Math.round(baseService * Math.max(0.8, mileageMultiplier));

    // Insurance renewals (Years 2, 3, 4, 5 with NCB discount)
    const baseInsurance = car.fiveYearCost?.insuranceCost || 90000;

    const total5YearRunning = estimatedFuelCost + estimatedServiceCost + baseInsurance;
    const effectiveCostPerKm = (total5YearRunning / totalKmIn5Years).toFixed(2);
    const monthlyRunningBurden = Math.round(total5YearRunning / 60);

    return {
      totalKmIn5Years,
      costPerKm,
      estimatedFuelCost,
      estimatedServiceCost,
      baseInsurance,
      total5YearRunning,
      effectiveCostPerKm,
      monthlyRunningBurden
    };
  }, [monthlyKm, activeVariant.fuel, car.fiveYearCost]);

  // Similar cars to consider (exclude current car)
  const similarCars = useMemo(() => {
    return CARS_DATA.filter((c) => c.id !== car.id).slice(0, 3);
  }, [car.id]);

  const isCompared = isInCompare(car.id);

  // Smooth scroll handler for quick jump bar
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 pb-24 selection:bg-black selection:text-white">
      
      {/* 1. TOP BREADCRUMB & STICKY SUB-HEADER */}
      <div className="bg-white/90 backdrop-blur-md border-b border-zinc-200 sticky top-16 sm:top-20 z-40 transition-all shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-zinc-500 overflow-x-auto whitespace-nowrap scrollbar-none">
            <Link to="/" className="hover:text-black transition-colors flex items-center space-x-1">
              <span>Home</span>
            </Link>
            <span>/</span>
            <span className="text-zinc-600">{car.brand}</span>
            <span>/</span>
            <span className="font-bold text-black">{car.name}</span>
          </div>

          {/* Quick Jump Links & Action Buttons */}
          <div className="flex items-center space-x-4 sm:space-x-6 overflow-x-auto scrollbar-none py-1">
            <nav className="flex items-center space-x-4 text-xs font-semibold text-zinc-600 whitespace-nowrap">
              <a href="#overview" onClick={(e) => scrollToSection(e, 'overview')} className="hover:text-black transition-colors">
                Overview
              </a>
              <a href="#variant-decoder" onClick={(e) => scrollToSection(e, 'variant-decoder')} className="hover:text-black transition-colors">
                AI Variant Decoder
              </a>
              <a href="#on-road-price" onClick={(e) => scrollToSection(e, 'on-road-price')} className="hover:text-black transition-colors">
                On-Road Price
              </a>
              <a href="#tco-emi" onClick={(e) => scrollToSection(e, 'tco-emi')} className="hover:text-black transition-colors">
                5-Yr TCO & EMI
              </a>
              <a href="#alternatives" onClick={(e) => scrollToSection(e, 'alternatives')} className="hover:text-black transition-colors">
                Alternatives
              </a>
            </nav>

            <Link
              to={`/compare?car1=${car.id}`}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-black text-white hover:bg-zinc-800 transition-all shadow-subtle shrink-0"
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>Compare This Car</span>
            </Link>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* 2. HERO SHOWCASE & AI EXECUTIVE VERDICT (2-COLUMN LAYOUT) */}
        <section id="overview" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* LEFT COLUMN: Visuals & Quick Badges */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Main Visual Container */}
            <div className="relative aspect-[16/10] bg-white rounded-3xl overflow-hidden border border-zinc-200 shadow-elevated group p-4 sm:p-6 flex items-center justify-center">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />

              {/* Top Floating Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-black/90 text-white backdrop-blur-md border border-zinc-700 shadow-sm">
                  <Shield className="w-3.5 h-3.5 text-white" />
                  <span>{car.safetyRating}</span>
                </div>
                {car.bodyType === 'EV' && (
                  <div className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-bold bg-white/95 text-black backdrop-blur-md border border-zinc-200">
                    <Zap className="w-3.5 h-3.5 text-black" />
                    <span>Pure EV</span>
                  </div>
                )}
              </div>

              {/* Waiting Period Badge */}
              <div className="absolute top-4 right-4">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-black/80 backdrop-blur-md text-white border border-white/10 shadow-sm">
                  <Clock className="w-3.5 h-3.5 text-zinc-300" />
                  <span>Waiting: {car.waitingPeriod.split('in')[0]} in {cityConfig.name.split(' ')[0]}</span>
                </div>
              </div>

              {/* Current Discount Strip */}
              {car.currentDiscount && car.discountAmount > 0 && (
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/95 backdrop-blur-md border border-zinc-200 rounded-2xl p-3 flex items-center justify-between text-xs font-semibold text-black shadow-md">
                    <div className="flex items-center space-x-2">
                      <Tag className="w-4 h-4 text-black shrink-0" />
                      <span className="truncate">{car.currentDiscount}</span>
                    </div>
                    <span className="text-zinc-500 font-medium text-[11px] shrink-0">Official Offer</span>
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Exterior Color Selector */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-subtle">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Exterior Finish:</span>
                <span className="text-xs font-extrabold text-black">{selectedColor.name}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                {car.colors.map((color, idx) => {
                  const isSelected = selectedColor.name === color.name;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedColor(color)}
                      className={`w-7 h-7 rounded-full transition-all flex items-center justify-center relative ${
                        isSelected ? 'ring-2 ring-black ring-offset-2 scale-110' : 'hover:scale-105 border border-zinc-300'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {isSelected && (
                        <div className={`w-1.5 h-1.5 rounded-full ${color.hex === '#FFFFFF' || color.hex === '#FAFAFA' || color.hex === '#F9FAFB' || color.hex === '#F3F4F6' ? 'bg-black' : 'bg-white'}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Specs Bento Strip (4 Mini Boxes) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white p-3.5 rounded-2xl border border-zinc-200 shadow-subtle">
                <div className="flex items-center space-x-1.5 text-zinc-400 mb-1">
                  <Fuel className="w-3.5 h-3.5 text-zinc-600" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Fuel Type</span>
                </div>
                <p className="text-xs sm:text-sm font-extrabold text-black truncate">{car.fuelTypes.join(' / ')}</p>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-zinc-200 shadow-subtle">
                <div className="flex items-center space-x-1.5 text-zinc-400 mb-1">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-600" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Transmission</span>
                </div>
                <p className="text-xs sm:text-sm font-extrabold text-black truncate">{car.transmissions.join(', ')}</p>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-zinc-200 shadow-subtle">
                <div className="flex items-center space-x-1.5 text-zinc-400 mb-1">
                  <Gauge className="w-3.5 h-3.5 text-zinc-600" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Mileage / Range</span>
                </div>
                <p className="text-xs sm:text-sm font-extrabold text-black truncate">{car.mileage.split('(')[0]}</p>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-zinc-200 shadow-subtle">
                <div className="flex items-center space-x-1.5 text-zinc-400 mb-1">
                  <CarFront className="w-3.5 h-3.5 text-zinc-600" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Body Style</span>
                </div>
                <p className="text-xs sm:text-sm font-extrabold text-black truncate">{car.bodyType} • {car.seatingCapacity}</p>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Brand, Title & AI Honest Verdict */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            
            {/* Header Block */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-zinc-200 shadow-subtle">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-400 mb-1">
                <span className="uppercase tracking-wider">{car.brand} • {car.bodyType}</span>
                <span className="text-zinc-600 font-bold">{car.seatingCapacity}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-800 mt-1">
                {car.name}
              </h1>

              <p className="text-xs sm:text-sm text-zinc-500 mt-2 mb-6 font-normal leading-relaxed">
                {car.tagline}
              </p>

              {/* Price Banner */}
              <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-200">
                <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
                  <span>Selected Trim: <strong className="text-black">{activeVariant.name}</strong></span>
                  <span className="text-zinc-700 font-semibold">{cityConfig.name.split(' ')[0]}</span>
                </div>
                
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl sm:text-4xl font-black tracking-tight text-black">
                    {onRoadDetails.formattedTotalExact}
                  </span>
                  <span className="text-xs font-bold text-zinc-500">On-Road</span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-zinc-400 mt-2 pt-2 border-t border-zinc-200">
                  <span>Ex-Showroom: {formatRupees(activeVariant.price)}</span>
                  <span>RTO: {formatRupees(onRoadDetails.rto)}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center space-x-2 text-xs text-zinc-600 bg-zinc-100/70 p-3 rounded-xl border border-zinc-200">
                <LockOpen className="w-4 h-4 text-black shrink-0" />
                <span>Zero phone calls required. 100% verified tax breakdown.</span>
              </div>
            </div>

            {/* THE AI HONEST VERDICT CARD (Dark Mode aesthetic inside light page) */}
            <div className="bg-zinc-900 text-white p-6 sm:p-7 rounded-3xl border border-zinc-800 shadow-elevated">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-white" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-zinc-400">
                    AUTOPURE AI HONEST VERDICT
                  </span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-zinc-300 border border-white/10">
                  Algorithmic Audit
                </span>
              </div>

              <p className="text-sm font-semibold text-zinc-200 mb-5 leading-snug">
                "{car.aiVerdict.summary}"
              </p>

              {/* Why Buy (Pros) */}
              <div className="space-y-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center space-x-1.5">
                  <ThumbsUp className="w-3.5 h-3.5 text-white" />
                  <span>Why Buy (The Strengths)</span>
                </span>
                <ul className="space-y-1.5 text-xs text-zinc-300">
                  {car.aiVerdict.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why Skip (Cons) */}
              <div className="space-y-2 mb-5 pt-3 border-t border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center space-x-1.5">
                  <ThumbsDown className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Why Skip (The Compromises)</span>
                </span>
                <ul className="space-y-1.5 text-xs text-zinc-400">
                  {car.aiVerdict.cons.map((con, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <AlertTriangle className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Best Suited For */}
              <div className="p-3 bg-zinc-800/80 rounded-2xl border border-zinc-700/60 text-xs">
                <span className="font-bold text-white block mb-0.5">Best Suited For:</span>
                <span className="text-zinc-300">{car.aiVerdict.bestFor}</span>
              </div>
            </div>

          </div>

        </section>

        {/* 3 & 4: KILLER FEATURES 1 & 2 - AI VARIANT DECODER & ON-ROAD PRICE BREAKUP */}
        <section id="variant-decoder" className="my-16 pt-4">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT / CENTER: THE INTERACTIVE AI VARIANT DECODER (7 Cols) */}
            <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-subtle">
              
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-3">
                <div>
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-900 border border-zinc-200 mb-2">
                    <Layers className="w-3.5 h-3.5 text-black" />
                    <span>KILLER FEATURE 1</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black">
                    Interactive AI Variant Decoder
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                    Select any trim below to recalculate on-road receipt, taxes, and monthly EMI.
                  </p>
                </div>
              </div>

              {/* Filter Tabs for Variants */}
              <div className="flex flex-wrap items-center gap-3 mb-6 pb-4 border-b border-zinc-100">
                {/* Fuel Filter */}
                <div className="flex items-center space-x-1.5 bg-zinc-100 p-1 rounded-xl">
                  {['All', ...car.fuelTypes].map((fuel) => (
                    <button
                      key={fuel}
                      onClick={() => setFuelFilter(fuel)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        fuelFilter === fuel
                          ? 'bg-black text-white shadow-subtle'
                          : 'text-zinc-600 hover:text-black'
                      }`}
                    >
                      {fuel}
                    </button>
                  ))}
                </div>

                {/* Transmission Filter */}
                <div className="flex items-center space-x-1.5 bg-zinc-100 p-1 rounded-xl">
                  {['All', 'Manual', 'Automatic'].map((trans) => (
                    <button
                      key={trans}
                      onClick={() => setTransmissionFilter(trans)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        transmissionFilter === trans
                          ? 'bg-black text-white shadow-subtle'
                          : 'text-zinc-600 hover:text-black'
                      }`}
                    >
                      {trans}
                    </button>
                  ))}
                </div>
              </div>

              {/* Variant Cards List */}
              <div className="space-y-4">
                {filteredVariants.map((variant) => {
                  const isSelected = variant.id === activeVariant.id;
                  const varOnRoad = calculateOnRoad(variant.price, variant.fuel, null, car.discountAmount || 0);

                  return (
                    <div
                      key={variant.id}
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`rounded-2xl p-5 border transition-all cursor-pointer relative ${
                        isSelected
                          ? 'bg-zinc-50/80 border-2 border-black shadow-elevated ring-1 ring-black/5'
                          : 'bg-white border-zinc-200 hover:border-zinc-400 hover:shadow-subtle'
                      }`}
                    >
                      {/* VFM Top Badge */}
                      {variant.isVFM && (
                        <div className="absolute -top-3 left-4 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-black text-white border border-zinc-700 shadow-sm flex items-center space-x-1">
                          <span>✦ AI TOP PICK • BEST VALUE FOR MONEY</span>
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-1">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="text-base sm:text-lg font-extrabold text-black">
                              {variant.name}
                            </h3>
                            {isSelected && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-black text-white">
                                Active Trim
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-zinc-500 font-medium">
                            {variant.fuel} • {variant.transmission}
                          </span>
                        </div>

                        <div className="text-left sm:text-right">
                          <span className="text-lg sm:text-xl font-black text-black">
                            {formatRupees(variant.price)}
                          </span>
                          <span className="text-[11px] text-zinc-500 block">
                            Est. On-Road: <strong className="text-zinc-900">{varOnRoad.formattedTotal}</strong>
                          </span>
                        </div>
                      </div>

                      {/* AI Decoder Note Box */}
                      <div className="mt-3.5 p-3 rounded-xl bg-zinc-100/90 border border-zinc-200">
                        <div className="flex items-center space-x-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                          <Sparkles className="w-3.5 h-3.5 text-black" />
                          <span>AI Decision Analysis</span>
                        </div>
                        <p className="text-xs text-zinc-800 font-medium leading-relaxed">
                          {variant.aiDecoderNote}
                        </p>
                      </div>

                      {/* Key Features Pills */}
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {variant.keyFeatures.map((feat, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white border border-zinc-200 text-zinc-700"
                          >
                            <Check className="w-3 h-3 text-black" />
                            <span>{feat}</span>
                          </span>
                        ))}
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>

            {/* RIGHT: KILLER FEATURE 2 - ZERO SPAM INSTANT ON-ROAD PRICE BREAKUP (5 Cols, Sticky) */}
            <div id="on-road-price" className="lg:col-span-5 sticky top-32 space-y-6">
              
              <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-7 shadow-elevated">
                
                {/* Header with City Selector */}
                <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">
                      KILLER FEATURE 2
                    </span>
                    <h3 className="text-lg font-extrabold text-black">
                      Exact On-Road Price
                    </h3>
                  </div>

                  {/* Inline City Selector */}
                  <CarDetailsCityPopover
                    currentCityName={cityConfig.name}
                    citiesList={citiesList}
                    onSelectCity={(key) => setSelectedCityKey(key)}
                  />
                </div>

                {/* 100% Unlocked Badge */}
                <div className="my-4 flex items-center space-x-2 text-xs font-bold text-zinc-800 bg-zinc-100 px-3 py-2 rounded-xl border border-zinc-200">
                  <LockOpen className="w-4 h-4 text-black shrink-0" />
                  <span>100% Unlocked • No Phone Number Required</span>
                </div>

                <div className="text-xs text-zinc-500 mb-4">
                  Calculated for: <strong className="text-black">{activeVariant.name}</strong> in <strong className="text-black">{cityConfig.name}</strong>
                </div>

                {/* Dynamic Receipt-Style Breakup */}
                <div className="space-y-3 text-xs sm:text-sm divide-y divide-zinc-100">
                  
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-zinc-600 font-medium">Ex-Showroom Price</span>
                    <span className="font-bold text-black">{formatRupees(activeVariant.price)}</span>
                  </div>

                  <div className="pt-2.5 flex items-center justify-between">
                    <div>
                      <span className="text-zinc-600 font-medium">RTO / Registration Tax</span>
                      <span className="block text-[10px] text-zinc-400">
                        {onRoadDetails.rtoRatePercent}% state tax ({cityConfig.name.split(' ')[0]})
                      </span>
                    </div>
                    <span className="font-bold text-black">+ {formatRupees(onRoadDetails.rto)}</span>
                  </div>

                  <div className="pt-2.5 flex items-center justify-between">
                    <div>
                      <span className="text-zinc-600 font-medium">Comprehensive Insurance</span>
                      <span className="block text-[10px] text-zinc-400">1 Yr Own Damage + 3 Yr Third Party</span>
                    </div>
                    <span className="font-bold text-black">+ {formatRupees(onRoadDetails.insurance)}</span>
                  </div>

                  <div className="pt-2.5 flex items-center justify-between">
                    <div>
                      <span className="text-zinc-600 font-medium">Fastag, MCD & TCS (1%)</span>
                      <span className="block text-[10px] text-zinc-400">
                        {activeVariant.price > 1000000 ? 'Includes 1% Section 206C(1F) TCS' : 'FASTag + Municipal cess'}
                      </span>
                    </div>
                    <span className="font-bold text-black">+ {formatRupees(onRoadDetails.others)}</span>
                  </div>

                  {car.currentDiscount && car.discountAmount > 0 && (
                    <div className="pt-2.5 flex items-center justify-between text-black font-bold bg-zinc-50 -mx-3 px-3 py-2 rounded-xl border border-zinc-200">
                      <div>
                        <span>This Month's Cash Discount</span>
                        <span className="block text-[10px] font-normal text-zinc-500">Festive Dealer + Exchange Cut</span>
                      </div>
                      <span className="text-black text-sm">- {formatRupees(car.discountAmount)}</span>
                    </div>
                  )}

                  {/* Final On-Road Price */}
                  <div className="pt-4 flex items-baseline justify-between">
                    <div>
                      <span className="text-xs uppercase font-extrabold tracking-wider text-zinc-500 block">Final On-Road Price</span>
                      <span className="text-[10px] text-zinc-400">All taxes & statutory levies included</span>
                    </div>
                    <span className="text-2xl sm:text-3xl font-black tracking-tight text-black">
                      {onRoadDetails.formattedTotalExact}
                    </span>
                  </div>

                  {/* Unlock Anonymous Deal Button */}
                  <div className="pt-4">
                    <button
                      onClick={() => openDealModal(car, activeVariant)}
                      className="w-full inline-flex items-center justify-center space-x-2 py-3 px-4 bg-black hover:bg-zinc-800 text-white rounded-2xl text-xs sm:text-sm font-extrabold transition-all shadow-subtle group"
                    >
                      <LockOpen className="w-4 h-4 text-white" />
                      <span>Lock Anonymous Deal Pass (Zero Phone Spam)</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>

                {/* HIGH-REVENUE CONTEXTUAL NATIVE AD 1 (Inside On-Road Price Card) */}
                <div className="mt-6 pt-4 border-t border-zinc-200 bg-zinc-50 -mx-6 -mb-6 p-4 rounded-b-3xl">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      SPONSORED
                    </span>
                    <span className="text-[10px] text-zinc-500 font-medium">Direct Settlement</span>
                  </div>
                  <p className="text-xs font-semibold text-black leading-snug">
                    Save up to ₹18,000 on Zero-Dep Insurance for your new {car.name}.
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5 mb-2.5">
                    Bypass 40% dealer insurance commissions. 1-hour cashless claim guarantee.
                  </p>
                  <button
                    onClick={() => alert(`Pre-approved insurance quotes for ${car.name} generated. Zero dealer spam promise maintained!`)}
                    className="w-full inline-flex items-center justify-center space-x-1.5 px-3 py-2 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition-all shadow-subtle"
                  >
                    <span>Compare Quotes Without Phone Call</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* 5. KILLER FEATURE 3: 5-YEAR TRUE COST OF OWNERSHIP (TCO) & EMI CALCULATOR */}
        <section id="tco-emi" className="my-16 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-subtle">
          
          <div className="mb-8">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-900 border border-zinc-200 mb-2">
              <Calculator className="w-3.5 h-3.5 text-black" />
              <span>KILLER FEATURE 3</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black">
              5-Year True Cost of Ownership & Interactive EMI
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Test your exact loan repayment terms and projected 5-year running cost based on your monthly driving habits.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            
            {/* LEFT SIDE: SMART EMI CALCULATOR */}
            <div className="p-6 bg-zinc-50/70 rounded-3xl border border-zinc-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-extrabold text-black flex items-center space-x-2">
                  <CircleDollarSign className="w-4 h-4 text-black" />
                  <span>Smart EMI Calculator</span>
                </h3>
                <span className="text-xs font-bold text-zinc-600">
                  On-Road: {onRoadDetails.formattedTotalExact}
                </span>
              </div>

              {/* Slider 1: Down Payment */}
              <div className="mb-5">
                <div className="flex items-center justify-between text-xs font-semibold mb-2">
                  <span className="text-zinc-600">Down Payment ({downPaymentPercent}%)</span>
                  <span className="font-extrabold text-black">{formatRupees(emiCalculation.downPaymentAmount)}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  step="5"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer h-1.5 bg-zinc-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 mt-1">
                  <span>10% (Min)</span>
                  <span>50%</span>
                  <span>80% (Max)</span>
                </div>
              </div>

              {/* Slider 2: Interest Rate */}
              <div className="mb-5">
                <div className="flex items-center justify-between text-xs font-semibold mb-2">
                  <span className="text-zinc-600">Annual Interest Rate</span>
                  <span className="font-extrabold text-black">{interestRate}% p.a.</span>
                </div>
                <input
                  type="range"
                  min="7.0"
                  max="14.0"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer h-1.5 bg-zinc-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 mt-1">
                  <span>7.0%</span>
                  <span>8.5% (Prime PSU)</span>
                  <span>14.0%</span>
                </div>
              </div>

              {/* Slider 3: Loan Tenure */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs font-semibold mb-2">
                  <span className="text-zinc-600">Loan Duration</span>
                  <span className="font-extrabold text-black">{tenureYears} Years ({tenureYears * 12} Months)</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="7"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer h-1.5 bg-zinc-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 mt-1">
                  <span>1 Year</span>
                  <span>4 Years</span>
                  <span>7 Years</span>
                </div>
              </div>

              {/* EMI Output Highlight Box */}
              <div className="bg-black text-white p-5 rounded-2xl shadow-elevated">
                <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 block mb-1">
                  Estimated Monthly Installment
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black">{formatRupees(emiCalculation.monthlyEmi)}</span>
                  <span className="text-xs text-zinc-400 font-medium">/ month</span>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-zinc-400 block text-[10px]">Loan Principal:</span>
                    <span className="font-bold text-white">{formatRupees(emiCalculation.loanPrincipal)}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block text-[10px]">Total Interest:</span>
                    <span className="font-bold text-white">{formatRupees(emiCalculation.totalInterest)}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT SIDE: 5-YEAR TRUE COST ANALYZER (TCO) */}
            <div className="p-6 bg-zinc-50/70 rounded-3xl border border-zinc-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-extrabold text-black flex items-center space-x-2">
                  <Gauge className="w-4 h-4 text-black" />
                  <span>5-Year True Cost Analyzer (TCO)</span>
                </h3>
                <span className="text-xs font-bold text-zinc-600">
                  {activeVariant.fuel} Powered
                </span>
              </div>

              {/* Interactive Driving Slider */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs font-semibold mb-2">
                  <span className="text-zinc-600">Your Monthly Driving (KM)</span>
                  <span className="font-extrabold text-black">{monthlyKm.toLocaleString()} KM / Month</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="3000"
                  step="100"
                  value={monthlyKm}
                  onChange={(e) => setMonthlyKm(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer h-1.5 bg-zinc-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 mt-1">
                  <span>500 km (Low)</span>
                  <span>1,200 km (Avg Indian Driver)</span>
                  <span>3,000 km (High)</span>
                </div>
              </div>

              {/* Dynamic 5-Year Ownership Breakdown */}
              <div className="space-y-3 mb-6">
                
                {/* 1. Fuel / Charging */}
                <div className="p-3.5 bg-white rounded-2xl border border-zinc-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-black block">
                      1. Fuel / Electricity ({tcoCalculation.totalKmIn5Years.toLocaleString()} KM)
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      Calculated at ₹{tcoCalculation.costPerKm.toFixed(2)}/km for {activeVariant.fuel}
                    </span>
                  </div>
                  <span className="font-extrabold text-black text-sm">
                    {formatRupees(tcoCalculation.estimatedFuelCost)}
                  </span>
                </div>

                {/* 2. Maintenance & Service */}
                <div className="p-3.5 bg-white rounded-2xl border border-zinc-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-black block">
                      2. Periodic Maintenance & Consumables
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      5 annual services, synthetic fluids & brake pads
                    </span>
                  </div>
                  <span className="font-extrabold text-black text-sm">
                    {formatRupees(tcoCalculation.estimatedServiceCost)}
                  </span>
                </div>

                {/* 3. Insurance Renewals */}
                <div className="p-3.5 bg-white rounded-2xl border border-zinc-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-black block">
                      3. Insurance Renewals (Years 2 to 5)
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      Includes standard No-Claim Bonus (NCB) tiering
                    </span>
                  </div>
                  <span className="font-extrabold text-black text-sm">
                    {formatRupees(tcoCalculation.baseInsurance)}
                  </span>
                </div>

              </div>

              {/* TCO Summary Box */}
              <div className="bg-zinc-900 text-white p-5 rounded-2xl shadow-elevated">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">
                    Total 5-Year Running Cost:
                  </span>
                  <span className="text-2xl font-black text-white">
                    {formatRupees(tcoCalculation.total5YearRunning)}
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-zinc-800 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Net Running Cost Per KM:</span>
                  <span className="font-extrabold text-white text-sm">
                    ₹{tcoCalculation.effectiveCostPerKm} / km
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* HIGH-REVENUE CONTEXTUAL NATIVE AD 2 (Below 5-Year Calculator) */}
          <div className="mt-10 bg-zinc-50 border border-zinc-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 bg-white px-2 py-0.5 rounded border border-zinc-200">
                  SPONSORED
                </span>
                <span className="text-xs font-semibold text-zinc-600">Curated Delivery Pack</span>
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-black">
                Must-Have Accessories for your new {car.name}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-600 mt-1">
                Skip overpriced dealer accessory bundles. Get OEM-spec 4K Dual-Channel Dashcam with Sony Starvis Sensor, custom-molded 7D Mats, and high-flow wireless tire inflator at 50% lower cost.
              </p>
            </div>

            <button
              onClick={() => alert(`Accessory kit catalog for ${car.name} opened. Direct dispatch with 2-year replacement warranty.`)}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-black hover:bg-zinc-800 text-white rounded-2xl text-xs sm:text-sm font-semibold transition-all shadow-subtle shrink-0"
            >
              <span>Explore {car.name} Kit</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </section>

        {/* 7. "SIMILAR CARS TO CONSIDER" (TRAFFIC RETENTION) */}
        <section id="alternatives" className="my-16 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-900 border border-zinc-200 mb-2">
                <CarFront className="w-3.5 h-3.5 text-black" />
                <span>TRAFFIC RETENTION ENGINE</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black">
                Similar Cars to Consider
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                Cross-shopping options in the same price segment with 1-click side-by-side comparison.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarCars.map((altCar) => {
              const altRange = calculateCarRange(altCar);

              return (
                <div
                  key={altCar.id}
                  className="bg-white rounded-3xl border border-zinc-200 overflow-hidden hover:border-zinc-400 hover:shadow-elevated transition-all flex flex-col justify-between group"
                >
                  <div className="relative aspect-[16/10] bg-zinc-100 overflow-hidden">
                    <img
                      src={altCar.image}
                      alt={altCar.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/90 text-white backdrop-blur-md">
                        {altCar.safetyRating.split('(')[0]}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-semibold uppercase text-zinc-400">
                        {altCar.brand} • {altCar.bodyType}
                      </span>
                      <h4 className="text-lg font-bold text-black mt-0.5 mb-1">
                        {altCar.name}
                      </h4>
                      <p className="text-xs text-zinc-500 line-clamp-1 mb-3">
                        {altCar.tagline}
                      </p>

                      <div className="bg-zinc-50 p-2.5 rounded-xl border border-zinc-100 mb-4">
                        <span className="text-[10px] text-zinc-400 uppercase font-semibold block">
                          On-Road in {cityConfig.name.split(' ')[0]}
                        </span>
                        <span className="text-sm font-extrabold text-black">
                          {altRange.displayRange}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center space-x-2">
                      <Link
                        to={`/car/${altCar.id}`}
                        className="flex-1 inline-flex items-center justify-center space-x-1 py-2 px-3 bg-zinc-100 hover:bg-zinc-200 text-black rounded-xl text-xs font-bold transition-colors"
                      >
                        <span>Inspect</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>

                      <Link
                        to={`/compare?car1=${car.id}&car2=${altCar.id}`}
                        className="flex-1 inline-flex items-center justify-center space-x-1 py-2 px-3 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition-colors"
                      >
                        <GitCompare className="w-3.5 h-3.5" />
                        <span>Compare</span>
                      </Link>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </section>

      </div>

    </div>
  );
}
