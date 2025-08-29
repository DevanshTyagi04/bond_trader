import React, { useState } from 'react';
import { Filter, BarChart3 } from 'lucide-react';

interface BondFiltersProps {
  onFilter: (filters: { rating: string; sortBy: string }) => void;
}

export function BondFilters({ onFilter }: BondFiltersProps) {
  const [rating, setRating] = useState('all');
  const [sortBy, setSortBy] = useState('created_at');

  const handleFilterChange = (newRating: string, newSortBy: string) => {
    setRating(newRating);
    setSortBy(newSortBy);
    onFilter({ rating: newRating, sortBy: newSortBy });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="h-5 w-5 text-gray-600" />
        <h3 className="text-lg font-medium text-gray-900">Filter & Sort Bonds</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Credit Rating
          </label>
          <select
            value={rating}
            onChange={(e) => handleFilterChange(e.target.value, sortBy)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Ratings</option>
            <option value="AAA">AAA</option>
            <option value="AA">AA</option>
            <option value="A">A</option>
            <option value="BBB">BBB</option>
            <option value="BB">BB</option>
            <option value="B">B</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <BarChart3 className="h-4 w-4 inline mr-1" />
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => handleFilterChange(rating, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
                        <option value="rating">Credit Rating</option>
            <option value="interest_rate">Interest Rate (High to Low)</option>
            <option value="maturity_date">Maturity Date</option>
            <option value="face_value">Face Value</option>
          </select>
        </div>
      </div>
    </div>
  );
}