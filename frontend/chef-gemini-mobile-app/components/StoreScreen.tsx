import React, { useState, useEffect } from 'react';
import { Recipe, StoreItem } from '../types';
import { Minus, Plus, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';

interface Props {
  recipe: Recipe;
  onBack: () => void;
}

const StoreScreen: React.FC<Props> = ({ recipe, onBack }) => {
  const [cart, setCart] = useState<StoreItem[]>([]);

  // Initialize mock store items based on missing ingredients
  useEffect(() => {
    const items = recipe.missingIngredients.map((name, index) => ({
      id: `item-${index}`,
      name: name,
      price: Math.floor(Math.random() * 50) + 20, // Random price 20-70
      quantity: 1,
      imageColor: ['bg-red-100', 'bg-green-100', 'bg-yellow-100', 'bg-purple-100'][index % 4]
    }));
    setCart(items);
  }, [recipe]);

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handlePay = () => {
    const upiLink = `upi://pay?pa=demo@upi&pn=ChefGemini&am=${total}&cu=INR`;
    // Try to open UPI, fallback to alert for desktop/unsupported
    window.location.href = upiLink;
    setTimeout(() => {
        alert(`Redirecting to UPI Payment of ₹${total}...`);
    }, 500);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Store Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-3 z-10">
        <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
           <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-gray-800">QuickMart ⚡</h1>
          <p className="text-xs text-gray-500">Delivery in 8 minutes</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-4">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">
            For {recipe.name}
          </h2>
          
          <div className="space-y-3">
            {cart.map(item => (
              <div key={item.id} className="bg-white p-3 rounded-xl flex gap-3 shadow-sm">
                {/* Mock Image */}
                <div className={`w-16 h-16 rounded-lg ${item.imageColor} flex items-center justify-center shrink-0`}>
                   <ShoppingBag className="w-6 h-6 text-gray-400 opacity-50" />
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="font-medium text-gray-800">{item.name}</span>
                    <span className="font-bold text-gray-900">₹{item.price}</span>
                  </div>
                  <div className="text-xs text-gray-400">500g</div>
                </div>

                <div className="flex flex-col justify-end">
                  {item.quantity === 0 ? (
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-4 py-1.5 bg-brand-50 text-brand-600 text-sm font-bold rounded-lg border border-brand-200 uppercase"
                    >
                      Add
                    </button>
                  ) : (
                    <div className="flex items-center bg-brand-500 rounded-lg text-white h-8">
                      <button onClick={() => updateQuantity(item.id, -1)} className="px-2 hover:bg-brand-600 rounded-l-lg h-full flex items-center"><Minus className="w-3 h-3" /></button>
                      <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="px-2 hover:bg-brand-600 rounded-r-lg h-full flex items-center"><Plus className="w-3 h-3" /></button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggestion / Filler */}
        <div className="mt-8 border-t border-gray-200 pt-6 opacity-50 grayscale">
           <h3 className="text-lg font-bold mb-2">You might also need</h3>
           <div className="flex gap-3 overflow-x-hidden">
             <div className="w-24 h-32 bg-gray-200 rounded-lg"></div>
             <div className="w-24 h-32 bg-gray-200 rounded-lg"></div>
             <div className="w-24 h-32 bg-gray-200 rounded-lg"></div>
           </div>
        </div>
      </div>

      {/* Cart Footer */}
      {itemCount > 0 && (
        <div className="p-4 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <button 
            onClick={handlePay}
            className="w-full bg-brand-600 text-white rounded-xl p-4 flex items-center justify-between shadow-lg shadow-brand-500/30 active:scale-[0.99] transition-transform"
          >
            <div className="flex flex-col items-start">
              <span className="text-xs font-medium text-brand-200">{itemCount} items</span>
              <span className="text-lg font-bold">₹{total}</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-lg">
              Pay via UPI <ArrowRight className="w-5 h-5" />
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default StoreScreen;