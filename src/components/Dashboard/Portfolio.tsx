import React from 'react';
import { Holding, Bond } from '../../lib/database.types';
import { format } from 'date-fns';
import { TrendingUp, Calendar } from 'lucide-react';

interface PortfolioProps {
  holdings: (Holding & { bond: Bond })[];
}

export function Portfolio({ holdings }: PortfolioProps) {
  if (holdings.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No bonds in your portfolio yet.</p>
        <p className="text-sm text-gray-400 mt-2">Start trading to build your bond portfolio!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {holdings.map((holding) => (
        <div key={holding.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="flex justify-between items-start mb-3">
            <h4 className="font-semibold text-gray-900">{holding.bond.name}</h4>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">
              {holding.bond.rating}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-600 block">Quantity Owned</span>
              <span className="font-medium text-lg">{holding.quantity}</span>
            </div>
            <div>
              <span className="text-gray-600 block">Face Value</span>
              <span className="font-medium">${holding.bond.face_value.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-gray-600 block">Interest Rate</span>
              <span className="font-medium text-green-600 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                {holding.bond.interest_rate}%
              </span>
            </div>
            <div>
              <span className="text-gray-600 block">Maturity</span>
              <span className="font-medium flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {format(new Date(holding.bond.maturity_date), 'MMM yyyy')}
              </span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Value</span>
              <span className="text-xl font-bold text-green-600">
                ${(holding.bond.face_value * holding.quantity).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}