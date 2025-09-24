import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMerchant } from '../context/MerchantContext';
import { Plus, Package, DollarSign, TrendingUp, ExternalLink, Copy } from 'lucide-react';
import TransactionList from './TransactionList';
import ProductForm from './ProductForm';

const MerchantDashboard = () => {
  const navigate = useNavigate();
  const { merchant, products, transactions } = useMerchant();
  const [showProductForm, setShowProductForm] = useState(false);

  if (!merchant) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Please register as a merchant first
        </h1>
        <button
          onClick={() => navigate('/')}
          className="btn-primary"
        >
          Go to Registration
        </button>
      </div>
    );
  }

  const totalRevenue = transactions
    .filter(tx => tx.status === 'completed')
    .reduce((sum, tx) => sum + parseFloat(tx.amount), 0);

  const totalTransactions = transactions.length;
  const completedTransactions = transactions.filter(tx => tx.status === 'completed').length;

  const copyPaymentLink = (productId) => {
    const link = `${window.location.origin}/pay/${merchant.merchantId}/${productId}`;
    navigator.clipboard.writeText(link);
    // You could add a toast notification here
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {merchant.name}</p>
        </div>
        <button
          onClick={() => setShowProductForm(true)}
          className="btn-primary inline-flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</p>
            </div>
            <DollarSign className="w-8 h-8 text-success" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Transactions</p>
              <p className="text-2xl font-bold text-gray-900">{totalTransactions}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {totalTransactions > 0 ? Math.round((completedTransactions / totalTransactions) * 100) : 0}%
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Products</p>
              <p className="text-2xl font-bold text-gray-900">{products.length}</p>
            </div>
            <Package className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Your Products</h2>
          <span className="text-sm text-gray-500">{products.length} products</span>
        </div>
        
        {products.length === 0 ? (
          <div className="text-center py-8">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No products yet</p>
            <button
              onClick={() => setShowProductForm(true)}
              className="btn-primary"
            >
              Add Your First Product
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <div key={product.productId} className="border border-gray-200 rounded-lg p-4 hover:shadow-card transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">
                    ${product.price} {product.currency}
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => copyPaymentLink(product.productId)}
                      className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                      title="Copy payment link"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigate(`/pay/${merchant.merchantId}/${product.productId}`)}
                      className="p-2 text-primary hover:text-blue-700 transition-colors"
                      title="View payment page"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-6">Recent Transactions</h2>
        <TransactionList transactions={transactions.slice(0, 10)} />
      </div>

      {/* Product Form Modal */}
      {showProductForm && (
        <ProductForm onClose={() => setShowProductForm(false)} />
      )}
    </div>
  );
};

export default MerchantDashboard;