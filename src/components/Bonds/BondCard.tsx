import React from 'react';
import { Bond } from '../../lib/database.types';
import { format } from 'date-fns';
import { Star, Calendar, TrendingUp } from 'lucide-react';

interface BondCardProps {
  bond: Bond;
  onTrade: (bond: Bond) => void;
  isAuthenticated: boolean;
}

const ratingColors = {
  'AAA': 'bg-emerald-100 text-emerald-800',
  'AA': 'bg-green-100 text-green-800',
  'A': 'bg-blue-100 text-blue-800',
  'BBB': 'bg-yellow-100 text-yellow-800',
  'BB': 'bg-orange-100 text-orange-800',
  'B': 'bg-red-100 text-red-800',
  'CCC': 'bg-red-200 text-red-900',
  'CC': 'bg-red-300 text-red-900',
  'C': 'bg-red-400 text-red-900',
  'D': 'bg-gray-100 text-gray-800'
};

export function BondCard({ bond, onTrade, isAuthenticated }: BondCardProps) {
  const ratingColor = ratingColors[bond.rating as keyof typeof ratingColors] || 'bg-gray-100 text-gray-800';

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex-1">{bond.name}</h3>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${ratingColor} flex items-center gap-1`}>
          <Star className="h-3 w-3" />
          {bond.rating}
        </span>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Face Value</span>
          <span className="font-medium text-gray-900">${bond.face_value.toLocaleString()}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Interest Rate</span>
          <span className="font-medium text-green-600 flex items-center gap-1">
            <TrendingUp className="h-4 w-4" />
            {bond.interest_rate}%
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Maturity Date</span>
          <span className="font-medium text-gray-900 flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {format(new Date(bond.maturity_date), 'MMM dd, yyyy')}
          </span>
        </div>
      </div>

      <button
        onClick={() => onTrade(bond)}
        disabled={!isAuthenticated}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all font-medium"
      >
        {isAuthenticated ? 'Trade Bond' : 'Sign in to Trade'}
      </button>
    </div>
  );
}