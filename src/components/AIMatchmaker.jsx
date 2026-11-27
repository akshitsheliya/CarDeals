import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  X, 
  CheckCircle2, 
  Shield, 
  TrendingUp, 
  Fuel, 
  Search,
  RotateCcw
} from 'lucide-react';
import { CARS_DATA, AI_PROMPT_CHIPS } from '../data/carsData';
import { useCity } from '../context/CityContext';
import { useCompare } from '../context/CompareContext';

export default function AIMatchmaker({ onSelectCar }) {
  const [query, setQuery] = useState('');
  const [activeChip, setActiveChip] = useState(null);
  const [recommendationResult, setRecommendationResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const { calculateCarRange, cityConfig } = useCity();
  const { addToCompare, isInCompare } = useCompare();

  // Handle prompt chips click
  const handleChipClick = (chip) => {
    setActiveChip(chip.label);
    setQuery(chip.prompt);
    triggerAIAnalysis(chip.prompt, chip);
  };

  // Run AI matchmaking algorithm
  const triggerAIAnalysis = (searchPrompt, presetChip = null) => {
    setIsAnalyzing(true);
    setRecommendationResult(null);

    // Simulate intelligent generative processing delay (400ms for realistic instant feel)
    setTimeout(() => {
      let matchedCars = [];
      let matchScore = 96;
      let reasoning = "";

      if (presetChip) {
        matchedCars = CARS_DATA.filter((car) => presetChip.matchedCarIds.includes(car.id));
        matchScore = presetChip.matchScore;
        reasoning = presetChip.aiReasoning;
      } else {
        const lower = searchPrompt.toLowerCase();
        
        // Intelligent heuristics based on keywords
        if (lower.includes('ev') || lower.includes('electric') || lower.includes('commute') || lower.includes('running cost')) {
          matchedCars = CARS_DATA.filter((c) => c.bodyType === 'EV' || c.fuelTypes.includes('EV') || c.fuelTypes.includes('Hybrid'));
          matchScore = 98;
          reasoning = `Analyzed 6 models for daily efficiency. Tata Punch EV & Toyota Hyryder offer the lowest cost per kilometer in ${cityConfig.name}.`;
        } else if (lower.includes('safe') || lower.includes('ncap') || lower.includes('crash')) {
          matchedCars = CARS_DATA.filter((c) => c.safetyRating.includes('5-Star'));
          matchScore = 99;
          reasoning = `Filtered strictly for 5-Star Bharat NCAP / Global NCAP crash safety test ratings with standard 6 airbags and high-strength steel chassis.`;
        } else if (lower.includes('power') || lower.includes('highway') || lower.includes('fast') || lower.includes('tour')) {
          matchedCars = [
            CARS_DATA.find((c) => c.id === 'mahindra-xuv700'),
            CARS_DATA.find((c) => c.id === 'hyundai-creta'),
            CARS_DATA.find((c) => c.id === 'tata-nexon')
          ].filter(Boolean);
          matchScore = 97;
          reasoning = `Prioritized turbocharged torque, high-speed stability, and Level-2 ADAS driver assistance suites.`;
        } else if (lower.includes('budget') || lower.includes('10l') || lower.includes('cheap') || lower.includes('maintenance')) {
          matchedCars = CARS_DATA.filter((c) => c.exShowroomPrice.min <= 1000000);
          matchScore = 95;
          reasoning = `Filtered for sub-₹10 Lakh budget with lowest scheduled service bills and highest resale index.`;
        } else {
          // General match on name, brand, bodyType, or fuel
          matchedCars = CARS_DATA.filter(
            (c) =>
              c.name.toLowerCase().includes(lower) ||
              c.brand.toLowerCase().includes(lower) ||
              c.bodyType.toLowerCase().includes(lower) ||
              c.fuelTypes.some((f) => f.toLowerCase().includes(lower))
          );

          if (matchedCars.length === 0) {
            matchedCars = [CARS_DATA[0], CARS_DATA[1], CARS_DATA[3]];
          }
          matchScore = 94;
          reasoning = `Synthesized requirements against current ex-showroom, safety records, and waiting times in ${cityConfig.name}.`;
        }
      }

      setRecommendationResult({
        cars: matchedCars.slice(0, 3),
        matchScore,
        reasoning,
        queryPrompt: searchPrompt
      });
      setIsAnalyzing(false);
    }, 450);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    triggerAIAnalysis(query);
  };

  const clearResults = () => {
    setQuery('');
    setActiveChip(null);
    setRecommendationResult(null);
  };

  return (
    <section id="ai-matchmaker" className="w-full pt-10 pb-16 sm:pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Main Headline */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-900 border border-zinc-200 mb-4 shadow-subtle">
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span>AI CAR MATCHMAKER ENGINE 2.0</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tightest text-black leading-[1.1] mb-5">
            Find the right new car. <br className="hidden sm:inline" />
            <span className="text-zinc-400">Zero dealer spam.</span> Decoded by AI.
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            Instant accurate on-road prices for {cityConfig.name}. No phone numbers required. No endless salesperson calls. Just pure specs, honest verdicts, and variant intelligence.
          </p>
        </div>

        {/* The AI Search Box Container */}
        <div className="bg-white border border-zinc-300 rounded-3xl p-3 sm:p-4 shadow-elevated transition-all focus-within:border-black focus-within:ring-2 focus-within:ring-black/5">
          <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex items-center space-x-3 w-full px-3 py-2">
              <Search className="w-5 h-5 text-zinc-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask anything: 'Safest 7-seater SUV under 20L' or 'Commute 60km/day'..."
                className="w-full text-sm sm:text-base text-black placeholder:text-zinc-400 bg-transparent focus:outline-none font-medium"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="p-1 text-zinc-400 hover:text-black rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={isAnalyzing || !query.trim()}
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-black hover:bg-zinc-800 disabled:bg-zinc-300 text-white rounded-2xl text-sm font-semibold transition-all shadow-subtle active:scale-98"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Decoding...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Ask AI Matchmaker</span>
                </>
              )}
            </button>
          </form>

          {/* Interactive Chips */}
          <div className="mt-3 pt-3 border-t border-zinc-100 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider shrink-0 mr-1">
              Popular Prompts:
            </span>
            {AI_PROMPT_CHIPS.map((chip, idx) => {
              const isSelected = activeChip === chip.label;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-all text-left flex items-center space-x-1.5 ${
                    isSelected
                      ? 'bg-black text-white'
                      : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border border-zinc-200 hover:border-zinc-300'
                  }`}
                >
                  <span>"{chip.label}"</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Instant AI Recommendation Tray (Smooth Expansion) */}
        {recommendationResult && (
          <div className="mt-6 bg-zinc-900 text-white rounded-3xl p-5 sm:p-8 border border-zinc-800 shadow-modal animate-in fade-in slide-in-from-top-4 duration-300">
            
            {/* Header of Recommendation Tray */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white border border-white/20">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Algorithmic Match Result
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white text-black">
                      {recommendationResult.matchScore}% Match
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    Found {recommendationResult.cars.length} Cars Matching: "{recommendationResult.queryPrompt}"
                  </h3>
                </div>
              </div>

              <button
                onClick={clearResults}
                className="inline-flex items-center space-x-1 px-3 py-1.5 text-xs text-zinc-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors self-end sm:self-center"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset AI Tray</span>
              </button>
            </div>

            {/* AI Reasoning Summary */}
            <div className="py-4 text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal bg-zinc-800/50 rounded-2xl p-4 my-4 border border-zinc-700/50">
              <span className="text-white font-semibold">AI Decision Logic: </span>
              {recommendationResult.reasoning}
            </div>

            {/* Recommended Cars Cards Grid (Inside Tray) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {recommendationResult.cars.map((car, idx) => {
                const range = calculateCarRange(car);
                const isCompared = isInCompare(car.id);

                return (
                  <div
                    key={car.id}
                    className="bg-black/60 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-4 flex flex-col justify-between transition-all group"
                  >
                    <div>
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-3 bg-zinc-950">
                        <img
                          src={car.image}
                          alt={car.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-white text-black">
                          #{idx + 1} Best Pick
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-1">
                        <span>{car.brand} • {car.bodyType}</span>
                        <span className="text-zinc-300">{car.safetyRating.split('(')[0]}</span>
                      </div>

                      <h4 className="text-base font-bold text-white group-hover:text-zinc-200">
                        {car.name}
                      </h4>

                      <div className="mt-2 bg-zinc-900/90 rounded-xl p-2.5 border border-zinc-800">
                        <p className="text-[10px] text-zinc-400 uppercase font-semibold">
                          On-Road in {cityConfig.name.split(' ')[0]}
                        </p>
                        <p className="text-sm font-bold text-white">
                          {range.displayRange}
                        </p>
                      </div>

                      <p className="text-xs text-zinc-400 mt-2 line-clamp-2">
                        {car.aiVerdict.bestFor}
                      </p>
                    </div>

                    <div className="pt-4 mt-3 border-t border-zinc-800 flex items-center space-x-2">
                      <Link
                        to={`/car/${car.id}`}
                        className="flex-1 inline-flex items-center justify-center space-x-1 px-3 py-2 bg-white text-black hover:bg-zinc-200 rounded-xl text-xs font-bold transition-colors"
                      >
                        <span>Decode Variants</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>

                      <button
                        onClick={() => addToCompare(car)}
                        className={`p-2 rounded-xl text-xs border transition-colors ${
                          isCompared
                            ? 'bg-zinc-800 text-white border-zinc-700'
                            : 'bg-transparent text-zinc-300 border-zinc-700 hover:border-zinc-500 hover:text-white'
                        }`}
                        title="Compare car"
                      >
                        <Shield className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
