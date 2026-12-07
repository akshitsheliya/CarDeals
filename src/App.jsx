import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CityProvider } from './context/CityContext';
import { CompareProvider } from './context/CompareContext';
import { DealProvider } from './context/DealContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ComparisonDrawer from './components/ComparisonDrawer';
import DealPassModal from './components/DealPassModal';
import FloatingAIWidget from './components/FloatingAIWidget';
import Home from './pages/Home';
import ExploreCars from './pages/ExploreCars';
import CarDetails from './pages/CarDetails';
import Compare from './pages/Compare';
import AIMatchmakerPage from './pages/AIMatchmakerPage';
import WaitingAndDiscounts from './pages/WaitingAndDiscounts';
import BrandsPage from './pages/BrandsPage';
import DealersPage from './pages/DealersPage';
import DealerStorePage from './pages/DealerStorePage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <CityProvider>
      <CompareProvider>
        <DealProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-[#FAFAFA] font-sans antialiased text-zinc-900 selection:bg-black selection:text-white relative">
              <Navbar />
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/cars" element={<ExploreCars />} />
                  <Route path="/brands" element={<BrandsPage />} />
                  <Route path="/new-cars" element={<BrandsPage />} />
                  <Route path="/dealers" element={<DealersPage />} />
                  <Route path="/dealer/:brandSlug/:city/:dealerId" element={<DealerStorePage />} />
                  <Route path="/ai-matchmaker" element={<AIMatchmakerPage />} />
                  <Route path="/waiting-periods" element={<WaitingAndDiscounts />} />
                  <Route path="/car/:id" element={<CarDetails />} />
                  <Route path="/compare" element={<Compare />} />
                  <Route path="*" element={<Home />} />
                </Routes>
              </div>
              <ComparisonDrawer />
              <FloatingAIWidget />
              <DealPassModal />
              <Footer />
            </div>
          </BrowserRouter>
        </DealProvider>
      </CompareProvider>
    </CityProvider>
  );
}
