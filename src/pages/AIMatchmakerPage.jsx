import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  HelpCircle, 
  MessageSquare, 
  Check, 
  ArrowRight, 
  RotateCcw, 
  Shield, 
  Zap, 
  Fuel, 
  Clock, 
  Tag, 
  GitCompare, 
  CheckCircle2, 
  ChevronRight,
  Send,
  User,
  Bot,
  LockOpen
} from 'lucide-react';
import { CARS_DATA } from '../data/carsData';
import { useCity } from '../context/CityContext';
import { useCompare } from '../context/CompareContext';
import { useDeal } from '../context/DealContext';

export default function AIMatchmakerPage() {
  const { cityConfig, calculateOnRoad, formatRupees } = useCity();
  const { addToCompare, isInCompare } = useCompare();
  const { openDealModal } = useDeal();

  // Active view tab: 'quiz' | 'chat'
  const [activeTab, setActiveTab] = useState('quiz');

  /* ----------------------------------------------------
     TAB 1: 4-STEP INTERACTIVE QUIZ LOGIC
  ---------------------------------------------------- */
  const [quizStep, setQuizStep] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState({
    budget: '',
    usage: '',
    passengers: '',
    priority: ''
  });
  const [isScanning, setIsScanning] = useState(false);
  const [quizResults, setQuizResults] = useState(null);

  const handleSelectOption = (questionKey, optionValue) => {
    setQuizAnswers((prev) => ({ ...prev, [questionKey]: optionValue }));
    if (quizStep < 4) {
      setQuizStep((prev) => prev + 1);
    } else {
      runQuizAnalysis({ ...quizAnswers, [questionKey]: optionValue });
    }
  };

  const runQuizAnalysis = (answers) => {
    setIsScanning(true);
    setQuizResults(null);

    setTimeout(() => {
      let perfectCar = CARS_DATA[0]; // default Nexon
      let runnerUp1 = CARS_DATA[4]; // Brezza
      let runnerUp2 = CARS_DATA[2]; // Creta
      let matchScore = 98;
      let matchedVariant = perfectCar.variants[2]; // Creative+ DCA
      let rationale = "";

      // Logic matrix based on answers
      if (answers.priority === 'lowest-cost' || answers.usage === 'heavy') {
        perfectCar = CARS_DATA[3]; // Punch EV
        matchedVariant = perfectCar.variants[1]; // Adventure LR
        runnerUp1 = CARS_DATA[5]; // Hyryder
        runnerUp2 = CARS_DATA[0]; // Nexon
        matchScore = 99;
        rationale = `Your heavy daily driving profile (${answers.usage}) pairs impeccably with the Punch EV Adventure LR. At ₹1.25/km running cost, you will save over ₹5.4 Lakhs in fuel over 5 years with 0% RTO in ${cityConfig.name}.`;
      } else if (answers.priority === 'safety') {
        perfectCar = CARS_DATA[0]; // Nexon
        matchedVariant = perfectCar.variants.find((v) => v.isVFM) || perfectCar.variants[1];
        runnerUp1 = CARS_DATA[1]; // XUV700
        runnerUp2 = CARS_DATA[4]; // Brezza
        matchScore = 98;
        rationale = `5-Star Bharat NCAP crash protection was your top non-negotiable. Tata Nexon Pure S / Creative DCA comes equipped with 6 airbags, reinforced cabin cage, and segment-best 208mm ground clearance.`;
      } else if (answers.budget === '22l+' || answers.passengers === 'large') {
        perfectCar = CARS_DATA[1]; // XUV700
        matchedVariant = perfectCar.variants.find((v) => v.id.includes('ax5')) || perfectCar.variants[1];
        runnerUp1 = CARS_DATA[2]; // Creta
        runnerUp2 = CARS_DATA[5]; // Hyryder
        matchScore = 97;
        rationale = `For accommodating family and luggage with authoritative highway punch, the XUV700 AX5 delivers 200 horsepower, dual Mercedes-style screens, and panoramic skyroof within your target range.`;
      } else if (answers.priority === 'comfort') {
        perfectCar = CARS_DATA[2]; // Creta
        matchedVariant = perfectCar.variants.find((v) => v.isVFM) || perfectCar.variants[1];
        runnerUp1 = CARS_DATA[4]; // Brezza
        runnerUp2 = CARS_DATA[0]; // Nexon
        matchScore = 96;
        rationale = `For ultra-plush city automatic driving, Hyundai Creta S(O) iVT provides butter-smooth CVT transmission, light steering, panoramic sunroof, and unmatched cabin quietness.`;
      } else {
        perfectCar = CARS_DATA[4]; // Brezza
        matchedVariant = perfectCar.variants.find((v) => v.isVFM) || perfectCar.variants[1];
        runnerUp1 = CARS_DATA[0]; // Nexon
        runnerUp2 = CARS_DATA[2]; // Creta
        matchScore = 96;
        rationale = `Maruti Suzuki Brezza VXi/ZXi delivers the most pragmatic family ownership in India with 19.8 kmpl mileage, minimal service maintenance, and bulletproof 4-cylinder reliability.`;
      }

      setQuizResults({
        perfectCar,
        matchedVariant,
        runnerUp1,
        runnerUp2,
        matchScore,
        rationale,
        answers
      });
      setIsScanning(false);
    }, 700);
  };

  const restartQuiz = () => {
    setQuizStep(1);
    setQuizAnswers({ budget: '', usage: '', passengers: '', priority: '' });
    setQuizResults(null);
  };

  /* ----------------------------------------------------
     TAB 2: CONVERSATIONAL AI CHAT LOGIC
  ---------------------------------------------------- */
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: `Hello! I am your AUTOPURE AI Car Advisor. Ask me anything about new car purchases, EV vs Petrol calculations, safety ratings, or real on-road costs in ${cityConfig.name}. Zero salesperson spam guaranteed.`,
      cars: []
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSendMessage = (customText = null) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const lower = textToSend.toLowerCase();
      let replyText = "";
      let recommendedCars = [];

      if (lower.includes('ev') || lower.includes('petrol') || lower.includes('commute')) {
        replyText = `For a 40-50 km daily commute (~1,200 km/month), an electric SUV like the Tata Punch EV costs approx ₹1,500/month in home charging, compared to ₹7,200/month for a petrol SUV. Over 5 years, you will save approximately ₹3.4 Lakhs in running costs alone, plus you pay ${cityConfig.name.toLowerCase().includes('delhi') ? '0% RTO tax in Delhi!' : `subsidized EV RTO in ${cityConfig.name.split(' ')[0]}!`}`;
        recommendedCars = [CARS_DATA[3], CARS_DATA[0]];
      } else if (lower.includes('safe') || lower.includes('parents') || lower.includes('family')) {
        replyText = `For parents and family safety under ₹13L, the Tata Nexon Pure S / Creative DCA is my top recommendation with 5-Star Bharat NCAP safety, 6 airbags standard, high seating stance, and high ground clearance. Maruti Brezza is a close second for effortless 4-cylinder smoothness and easy service.`;
        recommendedCars = [CARS_DATA[0], CARS_DATA[4]];
      } else if (lower.includes('discount') || lower.includes('offer') || lower.includes('deal')) {
        replyText = `The highest cash discount this month is on the Mahindra XUV700 with up to ₹70,000 corporate and dealer exchange benefits, followed by Tata Punch EV with ₹65,000 green mobility festive cuts. Hyundai Creta has zero cash discounts due to high order backlog.`;
        recommendedCars = [CARS_DATA[1], CARS_DATA[3]];
      } else {
        replyText = `I analyzed our database against your request. Based on safety, fuel economy, and realistic on-road pricing in ${cityConfig.name}, here are the two strongest contenders:`;
        recommendedCars = [CARS_DATA[0], CARS_DATA[2]];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: replyText,
          cars: recommendedCars
        }
      ]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 pb-28 selection:bg-black selection:text-white">
      
      {/* Top Banner & Tab Switcher Header */}
      <div className="bg-white border-b border-zinc-200 sticky top-16 sm:top-20 z-30 shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                AUTOPURE COGNITIVE ENGINE
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-zinc-800">
              AI Car Matchmaker & Advisor
            </h1>
          </div>

          {/* Tab Switcher Pills */}
          <div className="flex items-center p-1 bg-zinc-100 rounded-2xl border border-zinc-200 self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('quiz')}
              className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'quiz'
                  ? 'bg-black text-white shadow-subtle'
                  : 'text-zinc-600 hover:text-black'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Guided 4-Step Quiz</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'chat'
                  ? 'bg-black text-white shadow-subtle'
                  : 'text-zinc-600 hover:text-black'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>AI Chat Advisor</span>
            </button>
          </div>

        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* =========================================================
            TAB 1: GUIDED 4-STEP QUIZ
        ========================================================= */}
        {activeTab === 'quiz' && (
          <div className="w-full">
            
            {isScanning ? (
              /* Loading Scanner Screen */
              <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center max-w-lg mx-auto shadow-elevated animate-in fade-in">
                <div className="w-16 h-16 border-4 border-zinc-200 border-t-black rounded-full animate-spin mx-auto mb-6" />
                <h3 className="text-xl font-black text-black mb-2">
                  Scanning 60+ Trims & Powertrains
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 max-w-xs mx-auto leading-relaxed">
                  Calculating 5-year running costs, Bharat NCAP records, and RTO taxes in {cityConfig.name}...
                </p>
              </div>
            ) : !quizResults ? (
              /* Quiz Step Container */
              <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-10 shadow-elevated">
                
                {/* Progress Indicators */}
                <div className="flex items-center justify-between pb-6 mb-8 border-b border-zinc-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Step {quizStep} of 4
                  </span>
                  <div className="flex items-center space-x-1.5">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`h-1.5 rounded-full transition-all ${
                          step === quizStep
                            ? 'w-8 bg-black'
                            : step < quizStep
                            ? 'w-4 bg-zinc-400'
                            : 'w-4 bg-zinc-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* STEP 1: BUDGET */}
                {quizStep === 1 && (
                  <div>
                    <span className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                      Step 1 • Financial Ceiling
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-black mb-2">
                      What is your strict On-Road Budget in {cityConfig.name.split(' ')[0]}?
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 mb-8">
                      We consider on-road pricing including road tax, insurance, and active cash discounts.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { id: 'under-10l', label: 'Under ₹10 Lakh', desc: 'Compact entry SUVs & fuel-efficient hatchbacks' },
                        { id: '10l-15l', label: '₹10L – ₹15 Lakh', desc: 'High-volume sub-4m SUVs with sunroof & automatics' },
                        { id: '15l-22l', label: '₹15L – ₹22 Lakh', desc: 'Midsize SUVs, Strong Hybrids & Long-Range EVs' },
                        { id: '22l+', label: '₹22 Lakh+', desc: 'Executive 7-seaters with 200PS & ADAS suites' }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => handleSelectOption('budget', opt.id)}
                          className="p-5 rounded-2xl border border-zinc-200 hover:border-black hover:shadow-subtle text-left transition-all group bg-zinc-50 hover:bg-white"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-base font-extrabold text-black">{opt.label}</span>
                            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
                          </div>
                          <p className="text-xs text-zinc-500">{opt.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2: USAGE */}
                {quizStep === 2 && (
                  <div>
                    <span className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                      Step 2 • Driving Cycle
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-black mb-2">
                      How much do you drive & on what terrain?
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 mb-8">
                      Determines whether Petrol, EV, Strong Hybrid, or Diesel yields the lowest total ownership cost.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { id: 'light', label: 'Mostly City Crawl (< 800 km/mo)', desc: 'Grocery runs, school pickups & weekend dinners' },
                        { id: 'mixed', label: 'Mixed City + Highway (~1,500 km/mo)', desc: 'Regular office commute + monthly road trips' },
                        { id: 'heavy', label: 'Heavy Daily Run (> 2,000 km/mo)', desc: 'Interstate travel & heavy daily mileage' }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => handleSelectOption('usage', opt.id)}
                          className="p-5 rounded-2xl border border-zinc-200 hover:border-black hover:shadow-subtle text-left transition-all group bg-zinc-50 hover:bg-white flex flex-col justify-between"
                        >
                          <div>
                            <span className="text-base font-extrabold text-black block mb-1">{opt.label}</span>
                            <p className="text-xs text-zinc-500">{opt.desc}</p>
                          </div>
                          <div className="mt-4 pt-2 flex items-center justify-end">
                            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 3: OCCUPANCY */}
                {quizStep === 3 && (
                  <div>
                    <span className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                      Step 3 • Cabin Space
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-black mb-2">
                      Who is typically riding with you?
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 mb-8">
                      Helps optimize cabin width, rear seat legroom, and boot capacity.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { id: 'solo', label: 'Solo Driver / Couple', desc: 'Prioritizing compact dimensions & easy city parking' },
                        { id: 'small-family', label: 'Family of 4-5 Members', desc: 'Needs comfortable rear seats with dedicated AC vents' },
                        { id: 'large', label: 'Large Family + Heavy Luggage', desc: 'Needs 6-7 seats or massive 450L+ cargo boot' }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => handleSelectOption('passengers', opt.id)}
                          className="p-5 rounded-2xl border border-zinc-200 hover:border-black hover:shadow-subtle text-left transition-all group bg-zinc-50 hover:bg-white flex flex-col justify-between"
                        >
                          <div>
                            <span className="text-base font-extrabold text-black block mb-1">{opt.label}</span>
                            <p className="text-xs text-zinc-500">{opt.desc}</p>
                          </div>
                          <div className="mt-4 pt-2 flex items-center justify-end">
                            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 4: NON-NEGOTIABLE PRIORITY */}
                {quizStep === 4 && (
                  <div>
                    <span className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                      Step 4 • The Deciding Factor
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-black mb-2">
                      What is your #1 Non-Negotiable Requirement?
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 mb-8">
                      Our algorithm weights this requirement highest during trim resolution.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { id: 'safety', label: '5-Star Crash Safety', desc: '6 airbags standard, high-strength steel chassis & ESP' },
                        { id: 'lowest-cost', label: 'Lowest Running Cost / EV', desc: 'Highest kmpl mileage or electric ₹1.25/km savings' },
                        { id: 'comfort', label: 'Automatic + Sunroof & Features', desc: 'Smooth effortless city driving with luxury comforts' },
                        { id: 'fast-delivery', label: 'Immediate Handover', desc: 'Shortest showroom waiting time with fast delivery' }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => handleSelectOption('priority', opt.id)}
                          className="p-5 rounded-2xl border border-zinc-200 hover:border-black hover:shadow-subtle text-left transition-all group bg-zinc-50 hover:bg-white"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-base font-extrabold text-black">{opt.label}</span>
                            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
                          </div>
                          <p className="text-xs text-zinc-500">{opt.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            ) : (
              /* THE AI RESULT SCREEN */
              <div className="space-y-8 animate-in fade-in duration-300">
                
                {/* Result Hero: #1 Perfect Match */}
                <div className="bg-zinc-900 text-white rounded-3xl p-6 sm:p-10 border border-zinc-800 shadow-2xl relative overflow-hidden">
                  
                  {/* Background aesthetic */}
                  <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800 relative z-10">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="px-3 py-1 rounded-full text-xs font-black bg-white text-black">
                          {quizResults.matchScore}% MATCH
                        </span>
                        <span className="text-xs font-extrabold uppercase tracking-wider text-zinc-400">
                          AI Top Recommendation
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-4xl font-black text-white mt-2">
                        {quizResults.perfectCar.name}
                      </h2>
                      <p className="text-sm font-bold text-zinc-300 mt-0.5">
                        Recommended Exact Trim: <span className="text-white underline">{quizResults.matchedVariant.name}</span>
                      </p>
                    </div>

                    <button
                      onClick={restartQuiz}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-zinc-800 text-zinc-300 hover:text-white transition-colors self-start sm:self-auto"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Retake Quiz</span>
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6 border-b border-zinc-800 relative z-10">
                    <div className="lg:col-span-5">
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-zinc-700 bg-white p-3 sm:p-4 flex items-center justify-center">
                        <img
                          src={quizResults.perfectCar.image}
                          alt={quizResults.perfectCar.name}
                          className="w-full h-full object-contain"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white text-black">
                            {quizResults.perfectCar.safetyRating.split('(')[0]}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                      {/* Price Banner */}
                      <div className="p-4 rounded-2xl bg-zinc-800/80 border border-zinc-700/80">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 block mb-0.5">
                          Calculated On-Road Price in {cityConfig.name.split(' ')[0]}
                        </span>
                        <div className="flex items-baseline space-x-2">
                          <span className="text-2xl sm:text-3xl font-black text-white">
                            {calculateOnRoad(quizResults.matchedVariant.price, quizResults.matchedVariant.fuel, null, quizResults.perfectCar.discountAmount).formattedTotalExact}
                          </span>
                          <span className="text-xs text-zinc-400">All Taxes & FASTag Included</span>
                        </div>
                      </div>

                      {/* Rationale */}
                      <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        <strong className="text-white">Why this variant fits you: </strong>
                        {quizResults.rationale}
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs">
                        {quizResults.matchedVariant.keyFeatures.slice(0, 4).map((f, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 border border-zinc-700">
                            ✓ {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-6 flex flex-wrap items-center gap-3 relative z-10">
                    <button
                      onClick={() => openDealModal(quizResults.perfectCar, quizResults.matchedVariant)}
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-black hover:bg-zinc-200 rounded-2xl text-xs sm:text-sm font-extrabold transition-all shadow-subtle"
                    >
                      <span>Lock This Deal (Zero Spam)</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <Link
                      to={`/car/${quizResults.perfectCar.id}`}
                      className="inline-flex items-center space-x-1.5 px-4 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-2xl text-xs sm:text-sm font-bold transition-all border border-zinc-700"
                    >
                      <span>Decode All Trims</span>
                    </Link>

                    <Link
                      to={`/compare?car1=${quizResults.perfectCar.id}&car2=${quizResults.runnerUp1.id}`}
                      className="inline-flex items-center space-x-1.5 px-4 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-2xl text-xs sm:text-sm font-bold transition-all border border-zinc-700"
                    >
                      <GitCompare className="w-4 h-4" />
                      <span>Compare with Runner-Up</span>
                    </Link>
                  </div>

                </div>

                {/* 2 Strong Runner-Ups */}
                <div>
                  <h3 className="text-base font-extrabold uppercase tracking-wider text-black mb-4">
                    Strong Runner-Up Alternatives
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[quizResults.runnerUp1, quizResults.runnerUp2].map((runner, idx) => {
                      const vfm = runner.variants.find((v) => v.isVFM) || runner.variants[1];
                      const onRoad = calculateOnRoad(vfm.price, vfm.fuel, null, runner.discountAmount);

                      return (
                        <div
                          key={runner.id}
                          className="bg-white border border-zinc-200 rounded-3xl p-5 hover:border-black transition-all shadow-subtle flex flex-col justify-between"
                        >
                          <div>
                            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4 bg-white p-3 sm:p-4 flex items-center justify-center border border-zinc-200">
                              <img
                                src={runner.image}
                                alt={runner.name}
                                className="w-full h-full object-contain"
                              />
                              <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black text-white">
                                #{idx + 2} Runner Up
                              </div>
                            </div>

                            <div className="flex items-center justify-between text-xs text-zinc-400 font-semibold mb-1">
                              <span>{runner.brand} • {runner.bodyType}</span>
                              <span className="text-zinc-600">{runner.safetyRating.split('(')[0]}</span>
                            </div>

                            <h4 className="text-lg font-extrabold text-black">
                              {runner.name}
                            </h4>
                            <p className="text-xs text-zinc-500 font-medium mb-3">
                              Recommended Trim: {vfm.name}
                            </p>

                            <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-200 mb-4">
                              <span className="text-[10px] uppercase font-bold text-zinc-400 block">
                                Est. On-Road ({cityConfig.name.split(' ')[0]})
                              </span>
                              <span className="text-base font-black text-black">
                                {onRoad.formattedTotalExact}
                              </span>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-zinc-100 flex items-center space-x-2">
                            <Link
                              to={`/car/${runner.id}`}
                              className="flex-1 inline-flex items-center justify-center py-2.5 px-3 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition-colors"
                            >
                              <span>Decode Variants</span>
                            </Link>

                            <button
                              onClick={() => openDealModal(runner, vfm)}
                              className="py-2.5 px-3 bg-zinc-100 hover:bg-zinc-200 text-black rounded-xl text-xs font-bold transition-colors"
                            >
                              Lock Deal
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* =========================================================
            TAB 2: CONVERSATIONAL AI CHAT INTERFACE
        ========================================================= */}
        {activeTab === 'chat' && (
          <div className="w-full bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-elevated flex flex-col h-[650px]">
            
            {/* Chat Header */}
            <div className="p-4 sm:p-5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-black">
                    AUTOPURE Conversational Agent
                  </h3>
                  <p className="text-[11px] text-zinc-500">
                    Live city tax engine & Bharat NCAP database connected
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-1.5 text-xs text-zinc-600 bg-white px-2.5 py-1 rounded-full border border-zinc-200">
                <LockOpen className="w-3 h-3 text-black" />
                <span>Zero Sales Telecalling</span>
              </div>
            </div>

            {/* Chat Messages Body */}
            <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 scrollbar-none">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-black text-white'
                        : 'bg-zinc-100 text-zinc-800 border border-zinc-200'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {/* Embedded Mini Car Recommendation Cards */}
                    {msg.cars && msg.cars.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {msg.cars.map((car) => {
                          const vfm = car.variants.find((v) => v.isVFM) || car.variants[0];
                          return (
                            <div
                              key={car.id}
                              className="bg-white p-3 rounded-xl border border-zinc-300 text-black shadow-subtle flex flex-col justify-between"
                            >
                              <div className="flex items-center space-x-2.5 mb-2">
                                <img
                                  src={car.image}
                                  alt={car.name}
                                  className="w-12 h-9 object-cover rounded-lg border border-zinc-200"
                                />
                                <div>
                                  <p className="font-extrabold text-xs">{car.name}</p>
                                  <span className="text-[10px] text-zinc-500">{car.safetyRating.split('(')[0]}</span>
                                </div>
                              </div>

                              <div className="flex items-center space-x-1.5 pt-2 border-t border-zinc-100">
                                <Link
                                  to={`/car/${car.id}`}
                                  className="flex-1 py-1 px-2 text-center text-[10px] font-bold bg-black text-white rounded-lg hover:bg-zinc-800"
                                >
                                  Decode Trims
                                </Link>
                                <button
                                  onClick={() => openDealModal(car, vfm)}
                                  className="py-1 px-2 text-[10px] font-bold bg-zinc-100 hover:bg-zinc-200 text-black rounded-lg"
                                >
                                  Lock Deal
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-zinc-100 border border-zinc-200 rounded-2xl px-4 py-3 text-xs text-zinc-500 flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Smart Prompt Suggestions Bar */}
            <div className="px-4 py-2.5 bg-zinc-50 border-t border-zinc-200 flex items-center space-x-2 overflow-x-auto scrollbar-none">
              <span className="text-[10px] font-bold uppercase text-zinc-400 shrink-0">
                Quick Prompts:
              </span>
              {[
                "Petrol vs EV for 40km daily run?",
                "Safest automatic car for my parents under ₹13L",
                "Which SUV has the highest discount right now?"
              ].map((promptText, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(promptText)}
                  className="whitespace-nowrap px-3 py-1 rounded-xl text-xs font-semibold bg-white hover:bg-zinc-100 text-zinc-700 border border-zinc-200 transition-all shrink-0 shadow-subtle"
                >
                  "{promptText}"
                </button>
              ))}
            </div>

            {/* Chat Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 sm:p-4 bg-white border-t border-zinc-200 flex items-center space-x-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask your car buying question..."
                className="flex-1 px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs sm:text-sm font-medium focus:outline-none focus:border-black"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className="p-2.5 sm:px-5 sm:py-2.5 bg-black hover:bg-zinc-800 disabled:bg-zinc-200 text-white rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-subtle shrink-0"
              >
                <Send className="w-4 h-4 sm:hidden" />
                <span className="hidden sm:inline">Send Message</span>
              </button>
            </form>

          </div>
        )}

      </div>

    </div>
  );
}
