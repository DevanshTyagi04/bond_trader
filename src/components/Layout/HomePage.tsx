import React from 'react';
import { BondList } from '../Bonds/BondList';
import { Bond } from '../../lib/database.types';
import { TrendingUp, Shield, Clock } from 'lucide-react';

interface HomePageProps {
  onTrade: (bond: Bond) => void;
  isAuthenticated: boolean;
}

export function HomePage({ onTrade, isAuthenticated }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Trade Corporate Bonds
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Access institutional-grade corporate bonds with competitive rates and secure peer-to-peer trading
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="bg-blue-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Shield className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Secure Trading</h3>
                <p className="text-blue-100">Bank-grade security with real-time transaction processing</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Competitive Rates</h3>
                <p className="text-blue-100">Access bonds from top-rated corporations with attractive yields</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Clock className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Real-Time Updates</h3>
                <p className="text-blue-100">Live portfolio updates and instant transaction confirmations</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bonds Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Available Bonds</h2>
          <p className="text-gray-600">Browse and invest in corporate bonds from leading companies</p>
        </div>

        <BondList onTrade={onTrade} isAuthenticated={isAuthenticated} />
      </div>
    </div>
  );
}