import React, { createContext, useContext, useState } from 'react';

const CompareContext = createContext();

export function CompareProvider({ children }) {
  const [comparedCars, setComparedCars] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const addToCompare = (car) => {
    if (comparedCars.find((c) => c.id === car.id)) {
      return;
    }
    if (comparedCars.length >= 3) {
      alert("You can compare up to 3 cars at once. Remove one to add another.");
      return;
    }
    setComparedCars((prev) => [...prev, car]);
    setIsDrawerOpen(true);
  };

  const removeFromCompare = (carId) => {
    setComparedCars((prev) => prev.filter((c) => c.id !== carId));
  };

  const isInCompare = (carId) => {
    return comparedCars.some((c) => c.id === carId);
  };

  const clearCompare = () => {
    setComparedCars([]);
    setIsDrawerOpen(false);
  };

  return (
    <CompareContext.Provider
      value={{
        comparedCars,
        addToCompare,
        removeFromCompare,
        isInCompare,
        clearCompare,
        isDrawerOpen,
        setIsDrawerOpen
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
}
