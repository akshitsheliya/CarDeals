import React, { createContext, useContext, useState, useEffect } from 'react';
import { CITIES_CONFIG } from '../data/carsData';

const CityContext = createContext();

export function CityProvider({ children }) {
  const [selectedCityKey, setSelectedCityKey] = useState(() => {
    return localStorage.getItem('autopure_city') || 'delhi';
  });

  useEffect(() => {
    localStorage.setItem('autopure_city', selectedCityKey);
  }, [selectedCityKey]);

  const cityConfig = CITIES_CONFIG[selectedCityKey] || CITIES_CONFIG.delhi;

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
   * @param {number} exShowroom - Ex-showroom price in rupees
   * @param {string} fuelType - Fuel type ("Petrol", "Diesel", "EV", "Hybrid", etc.)
   * @param {string} overrideCityKey - Optional city key to calculate for
   * @param {number} discount - Optional cash discount to subtract
   */
  const calculateOnRoad = (exShowroom, fuelType = 'Petrol', overrideCityKey = null, discount = 0) => {
    const activeConfig = overrideCityKey ? (CITIES_CONFIG[overrideCityKey] || cityConfig) : cityConfig;
    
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
    const isEv = car.bodyType === 'EV' || car.fuelTypes.includes('EV');
    const primaryFuel = isEv ? 'EV' : car.fuelTypes[0] || 'Petrol';
    
    const minBreakdown = calculateOnRoad(car.exShowroomPrice.min, primaryFuel, overrideCityKey, car.discountAmount || 0);
    const maxBreakdown = calculateOnRoad(car.exShowroomPrice.max, primaryFuel, overrideCityKey, car.discountAmount || 0);

    return {
      minBreakdown,
      maxBreakdown,
      displayRange: `${minBreakdown.formattedTotal} - ${maxBreakdown.formattedTotal}`,
      cityName: overrideCityKey ? CITIES_CONFIG[overrideCityKey]?.name : cityConfig.name
    };
  };

  return (
    <CityContext.Provider
      value={{
        selectedCityKey,
        setSelectedCityKey,
        cityConfig,
        citiesList: Object.entries(CITIES_CONFIG).map(([key, val]) => ({
          key,
          name: val.name,
          state: val.state
        })),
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
