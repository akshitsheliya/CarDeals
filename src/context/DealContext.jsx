import React, { createContext, useContext, useState } from 'react';

const DealContext = createContext();

export function DealProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCar, setActiveCar] = useState(null);
  const [activeVariant, setActiveVariant] = useState(null);

  const openDealModal = (car, variant = null) => {
    setActiveCar(car);
    if (variant) {
      setActiveVariant(variant);
    } else if (car && car.variants) {
      const vfm = car.variants.find((v) => v.isVFM) || car.variants[0];
      setActiveVariant(vfm);
    }
    setIsOpen(true);
  };

  const closeDealModal = () => {
    setIsOpen(false);
  };

  return (
    <DealContext.Provider
      value={{
        isOpen,
        activeCar,
        activeVariant,
        openDealModal,
        closeDealModal
      }}
    >
      {children}
    </DealContext.Provider>
  );
}

export function useDeal() {
  const context = useContext(DealContext);
  if (!context) {
    throw new Error('useDeal must be used within a DealProvider');
  }
  return context;
}
