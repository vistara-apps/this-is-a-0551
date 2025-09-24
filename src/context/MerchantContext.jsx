import React, { createContext, useContext, useState, useEffect } from 'react';

const MerchantContext = createContext();

export const useMerchant = () => {
  const context = useContext(MerchantContext);
  if (!context) {
    throw new Error('useMerchant must be used within a MerchantProvider');
  }
  return context;
};

export const MerchantProvider = ({ children }) => {
  const [merchant, setMerchant] = useState(null);
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedMerchant = localStorage.getItem('localpay_merchant');
    const savedProducts = localStorage.getItem('localpay_products');
    const savedTransactions = localStorage.getItem('localpay_transactions');

    if (savedMerchant) {
      setMerchant(JSON.parse(savedMerchant));
    }
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }
  }, []);

  // Save to localStorage when data changes
  useEffect(() => {
    if (merchant) {
      localStorage.setItem('localpay_merchant', JSON.stringify(merchant));
    }
  }, [merchant]);

  useEffect(() => {
    localStorage.setItem('localpay_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('localpay_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const registerMerchant = (merchantData) => {
    const newMerchant = {
      merchantId: `merchant_${Date.now()}`,
      ...merchantData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setMerchant(newMerchant);
    return newMerchant;
  };

  const addProduct = (productData) => {
    const newProduct = {
      productId: `product_${Date.now()}`,
      merchantId: merchant?.merchantId,
      ...productData,
      createdAt: new Date().toISOString(),
    };
    setProducts(prev => [...prev, newProduct]);
    return newProduct;
  };

  const addTransaction = (transactionData) => {
    const newTransaction = {
      transactionId: `tx_${Date.now()}`,
      merchantId: merchant?.merchantId,
      ...transactionData,
      createdAt: new Date().toISOString(),
    };
    setTransactions(prev => [...prev, newTransaction]);
    return newTransaction;
  };

  const updateTransaction = (transactionId, updates) => {
    setTransactions(prev => 
      prev.map(tx => 
        tx.transactionId === transactionId 
          ? { ...tx, ...updates, updatedAt: new Date().toISOString() }
          : tx
      )
    );
  };

  const getProductById = (productId) => {
    return products.find(p => p.productId === productId);
  };

  const value = {
    merchant,
    products,
    transactions,
    registerMerchant,
    addProduct,
    addTransaction,
    updateTransaction,
    getProductById,
  };

  return (
    <MerchantContext.Provider value={value}>
      {children}
    </MerchantContext.Provider>
  );
};