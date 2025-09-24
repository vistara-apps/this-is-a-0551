import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMerchant } from '../context/MerchantContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { CreditCard, Shield, Zap, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useAccount } from 'wagmi';

const PaymentCheckout = () => {
  const { merchantId, productId } = useParams();
  const navigate = useNavigate();
  const { getProductById, addTransaction } = useMerchant();
  const { createSession, isConnected } = usePaymentContext();
  const { address } = useAccount();
  
  const [product, setProduct] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState('idle'); // idle, processing, success, error
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedCurrency, setSelectedCurrency] = useState('EURC');

  useEffect(() => {
    // For demo purposes, create a demo product if we're in demo mode
    if (merchantId === 'demo' && productId === 'demo-product') {
      setProduct({
        productId: 'demo-product',
        name: 'Demo Digital Product',
        description: 'This is a demonstration of LocalPay checkout process. No real payment will be processed.',
        price: 1.00,
        currency: 'EURC'
      });
    } else {
      const foundProduct = getProductById(productId);
      setProduct(foundProduct);
    }
  }, [merchantId, productId, getProductById]);

  const handlePayment = async () => {
    if (!isConnected) {
      setErrorMessage('Please connect your wallet first');
      return;
    }

    setPaymentStatus('processing');
    setErrorMessage('');

    try {
      // Simulate payment process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create transaction record
      const transaction = {
        customerId: address,
        amount: product.price.toString(),
        currency: product.currency,
        stablecoin: selectedCurrency,
        baseTxHash: `0x${Math.random().toString(16).substr(2, 64)}`,
        status: 'completed',
        processedAt: new Date().toISOString(),
      };

      if (merchantId !== 'demo') {
        addTransaction(transaction);
      }

      setPaymentStatus('success');
      
      // Auto-redirect after success
      setTimeout(() => {
        if (merchantId === 'demo') {
          navigate('/');
        } else {
          navigate('/dashboard');
        }
      }, 3000);

    } catch (error) {
      console.error('Payment failed:', error);
      setPaymentStatus('error');
      setErrorMessage(error.message || 'Payment failed. Please try again.');
    }
  };

  if (!product) {
    return (
      <div className="max-w-md mx-auto text-center py-12">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
        <p className="text-gray-600 mb-6">The requested product could not be found.</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Go Home
        </button>
      </div>
    );
  }

  if (paymentStatus === 'success') {
    return (
      <div className="max-w-md mx-auto text-center py-12 animate-fade-in">
        <CheckCircle className="w-16 h-16 text-success mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">
          Your payment for <strong>{product.name}</strong> has been processed successfully.
        </p>
        <div className="card text-left mb-6">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Amount:</span>
              <span className="font-medium">${product.price} {product.currency}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Currency:</span>
              <span className="font-medium">{selectedCurrency}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Network:</span>
              <span className="font-medium">Base</span>
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-500">Redirecting you back...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-8">
      {/* Mobile-first checkout interface matching the reference image */}
      <div className="card animate-slide-up">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <CreditCard className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">LocalPay Checkout</h1>
          {merchantId === 'demo' && (
            <p className="text-sm text-accent mt-2">Demo Mode - No real payment</p>
          )}
        </div>

        {/* Product Details */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h2 className="font-semibold text-gray-900 mb-2">{product.name}</h2>
          <p className="text-sm text-gray-600 mb-3">{product.description}</p>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-primary">
              ${product.price}
            </span>
            <span className="text-sm text-gray-500">{product.currency}</span>
          </div>
        </div>

        {/* Currency Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Pay with Stablecoin
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setSelectedCurrency('EURC')}
              className={`p-3 rounded-lg border-2 transition-all ${
                selectedCurrency === 'EURC'
                  ? 'border-primary bg-blue-50 text-primary'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium">EURC</div>
              <div className="text-xs text-gray-500">Euro Coin</div>
            </button>
            <button
              onClick={() => setSelectedCurrency('IDRX')}
              className={`p-3 rounded-lg border-2 transition-all ${
                selectedCurrency === 'IDRX'
                  ? 'border-primary bg-blue-50 text-primary'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium">IDRX</div>
              <div className="text-xs text-gray-500">Indonesian Rupiah</div>
            </button>
          </div>
        </div>

        {/* Payment Features */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <Zap className="w-4 h-4 text-success" />
            <span>Instant settlement on Base chain</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <Shield className="w-4 h-4 text-success" />
            <span>Secure payments with Coinbase Pay</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <CreditCard className="w-4 h-4 text-success" />
            <span>Low fees (&lt;$0.01)</span>
          </div>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-6">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <span className="text-sm text-red-700">{errorMessage}</span>
            </div>
          </div>
        )}

        {/* Payment Button */}
        <button
          onClick={handlePayment}
          disabled={paymentStatus === 'processing'}
          className={`w-full py-4 px-6 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
            paymentStatus === 'processing'
              ? 'bg-gray-400 cursor-not-allowed'
              : 'btn-primary text-lg'
          }`}
        >
          {paymentStatus === 'processing' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Processing Payment...</span>
            </>
          ) : (
            <>
              <span>Pay ${product.price}</span>
            </>
          )}
        </button>

        {/* Powered by */}
        <div className="text-center mt-6">
          <p className="text-xs text-gray-500">
            Powered by LocalPay on Base
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentCheckout;