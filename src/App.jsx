import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import MerchantDashboard from './components/MerchantDashboard';
import PaymentCheckout from './components/PaymentCheckout';
import LandingPage from './components/LandingPage';
import { MerchantProvider } from './context/MerchantContext';

function App() {
  return (
    <MerchantProvider>
      <Router>
        <div className="min-h-screen bg-bg">
          <Header />
          <main className="container mx-auto px-4 py-6 max-w-6xl">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<MerchantDashboard />} />
              <Route path="/pay/:merchantId/:productId" element={<PaymentCheckout />} />
            </Routes>
          </main>
        </div>
      </Router>
    </MerchantProvider>
  );
}

export default App;