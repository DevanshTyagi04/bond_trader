import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Portfolio } from './Portfolio';
import { TransactionHistory } from './TransactionHistory';
import { Holding, Transaction, Bond } from '../../lib/database.types';
import { supabase } from '../../lib/supabase';
import { Briefcase, Clock } from 'lucide-react';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('portfolio');
  const [holdings, setHoldings] = useState<(Holding & { bond: Bond })[]>([]);
  const [transactions, setTransactions] = useState<(Transaction & { bond: Bond })[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchUserData();
      subscribeToUpdates();
    }
  }, [user]);

  const fetchUserData = async () => {
    if (!user) return;

    try {
      // Fetch holdings with bond details
      const { data: holdingsData, error: holdingsError } = await supabase
        .from('holdings')
        .select(`
          *,
          bond:bonds(*)
        `)
        .eq('user_id', user.id)
        .gt('quantity', 0);

      if (holdingsError) throw holdingsError;

      // Fetch transactions with bond details
      const { data: transactionsData, error: transactionsError } = await supabase
        .from('transactions')
        .select(`
          *,
          bond:bonds(*)
        `)
        .eq('buyer_id', user.id)
        .order('timestamp', { ascending: false })
        .limit(50);

      if (transactionsError) throw transactionsError;

      setHoldings(holdingsData || []);
      setTransactions(transactionsData || []);
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const subscribeToUpdates = () => {
    if (!user) return;

    const channel = supabase.channel('user-updates')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'holdings',
          filter: `user_id=eq.${user.id}` 
        },
        () => fetchUserData()
      )
      .on('postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'transactions',
          filter: `buyer_id=eq.${user.id}`
        },
        () => fetchUserData()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const totalPortfolioValue = holdings.reduce((total, holding) => {
    return total + (holding.bond.face_value * holding.quantity);
  }, 0);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Investment Dashboard</h1>
        <p className="text-gray-600">Manage your bond portfolio and view transaction history</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-8 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Total Value</p>
            <p className="text-2xl font-bold text-green-600">${totalPortfolioValue.toLocaleString()}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Holdings</p>
            <p className="text-2xl font-bold text-blue-600">{holdings.length}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Transactions</p>
            <p className="text-2xl font-bold text-gray-900">{transactions.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'portfolio'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Briefcase className="h-4 w-4 inline mr-2" />
              Portfolio
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'transactions'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Clock className="h-4 w-4 inline mr-2" />
              Transaction History
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'portfolio' && <Portfolio holdings={holdings} />}
          {activeTab === 'transactions' && <TransactionHistory transactions={transactions} />}
        </div>
      </div>
    </div>
  );
}