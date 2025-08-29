import React, { useState, useEffect } from 'react';
import { Bond } from '../../lib/database.types';
import { BondCard } from './BondCard';
import { BondFilters } from './BondFilters';
import { supabase } from '../../lib/supabase';

interface BondListProps {
  onTrade: (bond: Bond) => void;
  isAuthenticated: boolean;
}

export function BondList({ onTrade, isAuthenticated }: BondListProps) {
  const [bonds, setBonds] = useState<Bond[]>([]);
  const [filteredBonds, setFilteredBonds] = useState<Bond[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBonds();
  }, []);

  const fetchBonds = async () => {
    try {
      const { data, error } = await supabase
        .from('bonds')
        .select('*')
        .order('rating', { ascending: false });

      if (error) throw error;
      setBonds(data);
      setFilteredBonds(data);
    } catch (error) {
      console.error('Error fetching bonds:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (filters: { rating: string; sortBy: string }) => {
    let filtered = [...bonds];

    if (filters.rating !== 'all') {
      filtered = filtered.filter(bond => bond.rating === filters.rating);
    }

    switch (filters.sortBy) {
      case 'rating':
        filtered.sort((a, b) => a.rating.localeCompare(b.rating));
        break;
      case 'interest_rate':
        filtered.sort((a, b) => b.interest_rate - a.interest_rate);
        break;
      case 'maturity_date':
        filtered.sort((a, b) => new Date(a.maturity_date).getTime() - new Date(b.maturity_date).getTime());
        break;
      case 'face_value':
        filtered.sort((a, b) => b.face_value - a.face_value);
        break;
    }

    setFilteredBonds(filtered);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <BondFilters onFilter={handleFilter} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBonds.map((bond) => (
          <BondCard
            key={bond.id}
            bond={bond}
            onTrade={onTrade}
            isAuthenticated={isAuthenticated}
          />
        ))}
      </div>
      
      {filteredBonds.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No bonds found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}