import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { Header } from './components/Layout/Header';
import { HomePage } from './components/Layout/HomePage';
import { Dashboard } from './components/Dashboard/Dashboard';
import { AuthForm } from './components/Auth/AuthForm';
import { TradingModal } from './components/Trading/TradingModal';
import { Bond } from './lib/database.types';

function App() {
  const [showAuth, setShowAuth] = useState(false);
  const [showTradingModal, setShowTradingModal] = useState(false);
  const [selectedBond, setSelectedBond] = useState<Bond | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'dashboard'>('home');
  const { user, loading } = useAuth();

  const handleTrade = (bond: Bond) => {
    if (!user) {
      setShowAuth(true);
      return;
    }
    setSelectedBond(bond);
    setShowTradingModal(true);
  };

  const handleTradingSuccess = () => {
    // Refresh data - the real-time subscriptions will handle updates
    setShowTradingModal(false);
    setSelectedBond(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onAuthClick={() => setShowAuth(true)}
        onDashboardClick={() => setCurrentView('dashboard')}
        onHomeClick={() => setCurrentView('home')}
        currentView={currentView}
      />

      {currentView === 'home' && (
        <HomePage 
          onTrade={handleTrade} 
          isAuthenticated={!!user}
        />
      )}

      {currentView === 'dashboard' && user && <Dashboard />}

      {showAuth && (
        <AuthForm onClose={() => setShowAuth(false)} />
      )}

      {showTradingModal && (
        <TradingModal
          bond={selectedBond}
          onClose={() => {
            setShowTradingModal(false);
            setSelectedBond(null);
          }}
          onSuccess={handleTradingSuccess}
        />
      )}
    </div>
  );
}

export default App;