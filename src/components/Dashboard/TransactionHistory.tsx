import React from 'react';
import { Transaction, Bond } from '../../lib/database.types';
import { format } from 'date-fns';
import { ArrowUpRight, DollarSign } from 'lucide-react';

interface TransactionHistoryProps {
  transactions: (Transaction & { bond: Bond })[];
}

export function TransactionHistory({ transactions }: TransactionHistoryProps) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No transactions yet.</p>
        <p className="text-sm text-gray-400 mt-2">Your bond purchases will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {transactions.map((transaction) => (
        <div key={transaction.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <ArrowUpRight className="h-4 w-4 text-green-600" />
              <span className="font-medium text-gray-900">Purchase</span>
            </div>
            <span className="text-sm text-gray-500">
              {format(new Date(transaction.timestamp), 'MMM dd, yyyy HH:mm')}
            </span>
          </div>

          <h4 className="font-semibold text-gray-900 mb-2">{transaction.bond.name}</h4>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-600 block">Quantity</span>
              <span className="font-medium">{transaction.quantity}</span>
            </div>
            <div>
              <span className="text-gray-600 block">Price per Bond</span>
              <span className="font-medium">${transaction.price.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-gray-600 block">Interest Rate</span>
              <span className="font-medium text-green-600">{transaction.bond.interest_rate}%</span>
            </div>
            <div>
              <span className="text-gray-600 block">Rating</span>
              <span className="font-medium">{transaction.bond.rating}</span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                Total Paid
              </span>
              <span className="text-lg font-bold text-gray-900">
                ${(transaction.price * transaction.quantity).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}