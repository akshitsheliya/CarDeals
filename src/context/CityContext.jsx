import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { CITIES_CONFIG } from '../data/carsData';

const CityContext = createContext();

export function CityProvider({ children }) {
  // Store custom location if entered by user
  const [customLocation, setCustomLocationState] = useState(() => {
    try {
      const saved = localStorage.getItem('autopure_custom_city');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [selectedCityKey, setSelectedCityKeyState] = useState(() => {
    return localStorage.getItem('autopure_city') || 'delhi';
  });

  useEffect(() => {
    localStorage.setItem('autopure_city', selectedCityKey);
  }, [selectedCityKey]);

  // Set custom city (e.g. user typed "Rohtak" or "Udupi")
  const setCustomLocation = (cityName, stateName = 'India') => {
    if (!cityName || !cityName.trim()) return;
    const cleanName = cityName.trim();
    const customConfig = {
      name: cleanName,
      state: stateName,
      petrolRtoRate: 0.10,    // Standard ~10% average
      dieselRtoRate: 0.12,
      evRtoRate: 0.02,
      hybridRtoRate: 0.10,
      mcdCharges: 1500,
      fastagRegistration: 1500,
      insuranceMultiplier: 0.038,
      isCustom: true
    };
    setCustomLocationState(customConfig);
    setSelectedCityKeyState('custom');
    localStorage.setItem('autopure_custom_city', JSON.stringify(customConfig));
  };

  const setSelectedCityKey = (key) => {
    if (key !== 'custom') {
      setSelectedCityKeyState(key);
    }
  };

  // Resolve current active city config
  const cityConfig = useMemo(() => {
    if (selectedCityKey === 'custom' && customLocation) {
      return customLocation;
    }
    return CITIES_CONFIG[selectedCityKey] || CITIES_CONFIG.delhi;
  }, [selectedCityKey, customLocation]);

  // Popular metros for quick access chips
  const popularMetros = [
    { key: 'delhi', name: 'Delhi NCR' },
    { key: 'mumbai', name: 'Mumbai' },
    { key: 'bangalore', name: 'Bangalore' },
    { key: 'hyderabad', name: 'Hyderabad' },
    { key: 'chennai', name: 'Chennai' },
    { key: 'pune', name: 'Pune' },
    { key: 'kolkata', name: 'Kolkata' },
    { key: 'ahmedabad', name: 'Ahmedabad' }
  ];

  // Full alphabetical list of preset cities
  const citiesList = useMemo(() => {
    return Object.entries(CITIES_CONFIG).map(([key, val]) => ({
      key,
      name: val.name,
      state: val.state
    })).sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  // Format number to Indian Lakh format (e.g., 914000 -> "₹9.14 Lakh")
  const formatLakh = (amount) => {
    if (!amount && amount !== 0) return '₹0';
    const inLakhs = (amount / 100000).toFixed(2);
    return `₹${inLakhs} Lakh`;
  };

  // Format number to Indian Rupee with commas (e.g., 914000 -> "₹9,14,000")
  const formatRupees = (amount) => {
    if (!amount && amount !== 0) return '₹0';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  /**
   * Calculate exact On-Road Price breakdown
   */
  const calculateOnRoad = (exShowroom, fuelType = 'Petrol', overrideCityKey = null, discount = 0) => {
    let activeConfig = cityConfig;
    if (overrideCityKey) {
      if (overrideCityKey === 'custom' && customLocation) {
        activeConfig = customLocation;
      } else {
        activeConfig = CITIES_CONFIG[overrideCityKey] || cityConfig;
      }
    }
    
    let rtoRate = activeConfig.petrolRtoRate;
    const lowerFuel = (fuelType || '').toLowerCase();
    
    if (lowerFuel.includes('ev') || lowerFuel.includes('electric')) {
      rtoRate = activeConfig.evRtoRate;
    } else if (lowerFuel.includes('diesel')) {
      rtoRate = activeConfig.dieselRtoRate;
    } else if (lowerFuel.includes('hybrid')) {
      rtoRate = activeConfig.hybridRtoRate;
    }

    const rto = Math.round(exShowroom * rtoRate);
    const insurance = Math.round(exShowroom * activeConfig.insuranceMultiplier);
    const fastag = activeConfig.fastagRegistration || 1500;
    const mcd = activeConfig.mcdCharges || 2000;
    
    // TCS is 1% on cars with Ex-Showroom exceeding ₹10,00,000
    const tcs = exShowroom > 1000000 ? Math.round(exShowroom * 0.01) : 0;
    
    const others = fastag + mcd + tcs;
    const grossOnRoad = exShowroom + rto + insurance + others;
    const netOnRoad = Math.max(0, grossOnRoad - (discount || 0));

    return {
      exShowroom,
      rto,
      rtoRatePercent: (rtoRate * 100).toFixed(1),
      insurance,
      fastag,
      mcd,
      tcs,
      others,
      grossOnRoad,
      totalOnRoad: netOnRoad,
      discount: discount || 0,
      formattedTotal: formatLakh(netOnRoad),
      formattedTotalExact: formatRupees(netOnRoad),
      formattedExShowroom: formatLakh(exShowroom),
      cityName: activeConfig.name
    };
  };

  /**
   * Calculate on-road price range for a car model
   */
  const calculateCarRange = (car, overrideCityKey = null) => {
    const isEv = car.bodyType === 'EV' || (car.fuelTypes && car.fuelTypes.includes('EV'));
    const primaryFuel = isEv ? 'EV' : (car.fuelTypes ? car.fuelTypes[0] : 'Petrol');
    
    const minBreakdown = calculateOnRoad(car.exShowroomPrice.min, primaryFuel, overrideCityKey, car.discountAmount || 0);
    const maxBreakdown = calculateOnRoad(car.exShowroomPrice.max, primaryFuel, overrideCityKey, car.discountAmount || 0);

    return {
      minBreakdown,
      maxBreakdown,
      displayRange: `${minBreakdown.formattedTotal} - ${maxBreakdown.formattedTotal}`,
      cityName: overrideCityKey ? (CITIES_CONFIG[overrideCityKey]?.name || cityConfig.name) : cityConfig.name
    };
  };

  return (
    <CityContext.Provider
      value={{
        selectedCityKey,
        setSelectedCityKey,
        customLocation,
        setCustomLocation,
        popularMetros,
        cityConfig,
        citiesList,
        calculateOnRoad,
        calculateCarRange,
        formatLakh,
        formatRupees
      }}
    >
      {children}
    </CityContext.Provider>
  );
}

export function useCity() {
  const context = useContext(CityContext);
  if (!context) {
    throw new Error('useCity must be used within a CityProvider');
  }
  return context;
}
