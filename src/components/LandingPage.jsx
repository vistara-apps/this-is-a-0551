import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMerchant } from '../context/MerchantContext';
import { CreditCard, Zap, Shield, Globe, ArrowRight, CheckCircle } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const { merchant, registerMerchant } = useMerchant();
  const [showSignup, setShowSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    walletAddress: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    registerMerchant(formData);
    navigate('/dashboard');
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Settlements",
      description: "Sub-second confirmations with fees under $0.01 on Base chain"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure Payments",
      description: "Built-in security with Coinbase Pay and blockchain technology"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Reach",
      description: "Accept EURC and IDRX stablecoins from customers worldwide"
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: "Easy Integration",
      description: "Simple SDKs and APIs for web and POS systems"
    }
  ];

  if (merchant) {
    return (
      <div className="text-center py-12">
        <div className="mb-8">
          <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome back, {merchant.name}!
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Ready to manage your crypto payments?
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>Go to Dashboard</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Effortless Crypto Payments<br />for Modern Merchants
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Accept EURC and IDRX stablecoins with Coinbase Pay on Base chain. 
          Low fees, instant settlements, and seamless integration.
        </p>
        
        {!showSignup ? (
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => setShowSignup(true)}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/pay/demo/demo-product')}
              className="btn-secondary"
            >
              Try Demo Payment
            </button>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <div className="card animate-slide-up">
              <h2 className="text-2xl font-semibold mb-6 text-center">Join LocalPay</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Business Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Your business name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="walletAddress" className="block text-sm font-medium text-gray-700 mb-2">
                    Wallet Address (Base)
                  </label>
                  <input
                    type="text"
                    id="walletAddress"
                    name="walletAddress"
                    required
                    value={formData.walletAddress}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="0x..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Create Account
                </button>
              </form>
              <button
                onClick={() => setShowSignup(false)}
                className="text-sm text-gray-500 hover:text-gray-700 mt-4 block text-center w-full"
              >
                Back to overview
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Features Section */}
      {!showSignup && (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="card text-center animate-fade-in">
              <div className="text-primary mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Stats Section */}
      {!showSignup && (
        <div className="card bg-gradient-to-r from-primary to-blue-600 text-white text-center">
          <h2 className="text-3xl font-bold mb-6">Why Choose LocalPay?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">&lt;$0.01</div>
              <div className="text-blue-100">Transaction Fees</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">&lt;1s</div>
              <div className="text-blue-100">Settlement Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-blue-100">Uptime</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;