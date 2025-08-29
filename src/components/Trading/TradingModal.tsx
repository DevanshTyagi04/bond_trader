import React, { useState, useEffect } from 'react';
import { Bond } from '../../lib/database.types';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import { ShoppingCart, DollarSign } from 'lucide-react';

interface TradingModalProps {
  bond: Bond | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function TradingModal({ bond, onClose, onSuccess }: TradingModalProps) {
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    if (bond) {
      setPrice(bond.face_value.toString());
    }
  }, [bond]);

  if (!bond || !user) return null;

  const handleTrade = async () => {
    if (!price || !quantity || quantity < 1) {
      setError('Please enter valid price and quantity');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Create transaction
      const { error: transactionError } = await supabase
        .from('transactions')
        .insert({
          buyer_id: user.id,
          bond_id: bond.id,
          price: parseFloat(price),
          quantity: quantity
        });

      if (transactionError) throw transactionError;

      // Update or create holding
      const { data: existingHolding } = await supabase
        .from('holdings')
        .select('*')
        .eq('user_id', user.id)
        .eq('bond_id', bond.id)
        .single();

      if (existingHolding) {
        const { error: updateError } = await supabase
          .from('holdings')
          .update({ quantity: existingHolding.quantity + quantity })
          .eq('id', existingHolding.id);

        if (updateError) throw updateError;
      } else {
        const { error: insertError } = await supabase
          .from('holdings')
          .insert({
            user_id: user.id,
            bond_id: bond.id,
            quantity: quantity
          });

        if (insertError) throw insertError;
      }

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Transaction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Purchase Bond</h3>
          </div>
        </div>

        <div className="p-6">
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h4 className="font-medium text-gray-900 mb-2">{bond.name}</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Rating:</span>
                <span className="font-medium ml-2">{bond.rating}</span>
              </div>
              <div>
                <span className="text-gray-600">Interest Rate:</span>
                <span className="font-medium ml-2">{bond.interest_rate}%</span>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <DollarSign className="h-4 w-4 inline mr-1" />
                Price per Bond
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter price"
                step="0.01"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="1"
              />
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-blue-700 font-medium">Total Cost:</span>
                <span className="text-xl font-bold text-blue-900">
                  ${(parseFloat(price || '0') * quantity).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleTrade}
              disabled={loading}
              className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
            >
              {loading ? 'Processing...' : 'Purchase Bond'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}