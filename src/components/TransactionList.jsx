import React from 'react';
import { CheckCircle, Clock, XCircle, ArrowUpRight } from 'lucide-react';

const TransactionList = ({ transactions, variant = 'detailed' }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-accent" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case 'completed':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'pending':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'failed':
        return `${baseClasses} bg-red-100 text-red-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="text-center py-8">
        <ArrowUpRight className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">No transactions yet</p>
      </div>
    );
  }

  if (variant === 'simplified') {
    return (
      <div className="space-y-2">
        {transactions.map((transaction) => (
          <div key={transaction.transactionId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              {getStatusIcon(transaction.status)}
              <span className="font-medium">${transaction.amount}</span>
            </div>
            <span className="text-sm text-gray-500">
              {new Date(transaction.createdAt).toLocaleDateString()}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-medium text-gray-700">Transaction ID</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Currency</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
            <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.transactionId} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(transaction.status)}
                  <span className="font-mono text-sm">
                    {transaction.transactionId.slice(0, 12)}...
                  </span>
                </div>
              </td>
              <td className="py-3 px-4 font-medium">
                ${transaction.amount}
              </td>
              <td className="py-3 px-4">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {transaction.stablecoin}
                </span>
              </td>
              <td className="py-3 px-4">
                <span className={getStatusBadge(transaction.status)}>
                  {transaction.status}
                </span>
              </td>
              <td className="py-3 px-4 text-sm text-gray-600">
                {new Date(transaction.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionList;