import React from 'react';
import { Recipe } from '../types';
import { ShoppingCart, ArrowLeft, ExternalLink } from 'lucide-react';

interface Props {
  recipe: Recipe;
  onBack: () => void;
  onContinue?: () => void;
}

const StoreScreen: React.FC<Props> = ({ recipe, onBack, onContinue }) => {
  const handleShopNow = () => {
    // Store recipe and return URL in localStorage
    localStorage.setItem('chefGemini_recipe', JSON.stringify(recipe));
    localStorage.setItem('chefGemini_returnUrl', window.location.href);
    
    // Build URL with missing ingredients as query params
    const ingredients = recipe.missingIngredients.join(',');
    const blinkitUrl = `http://localhost:5174?ingredients=${encodeURIComponent(ingredients)}&recipe=${encodeURIComponent(recipe.name)}`;
    
    // Redirect to Blinkit clone
    window.location.href = blinkitUrl;
  };

  const handleContinueWithout = () => {
    if (onContinue) {
      onContinue();
    } else {
      alert('Starting cooking without missing ingredients! 👨‍🍳');
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Store Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-3 z-10">
        <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
           <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-gray-800">Get Missing Ingredients</h1>
          <p className="text-xs text-gray-500">For {recipe.name}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {/* Missing Ingredients List */}
        <div className="bg-white rounded-2xl p-5 shadow-md border border-orange-100 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-orange-600" />
            Missing Ingredients
          </h2>
          
          <div className="space-y-2 mb-4">
            {recipe.missingIngredients.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg border border-orange-100">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <div className="flex items-start gap-3">
              <ExternalLink className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-blue-900 mb-1">Shop on QuickMart</h3>
                <p className="text-xs text-blue-700 leading-relaxed">
                  We'll redirect you to our partner store for fast 8-minute delivery. 
                  Your recipe will be saved, and you'll return here after checkout.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button 
            onClick={handleShopNow}
            className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl p-4 flex items-center justify-center gap-2 shadow-lg shadow-green-500/30 active:scale-[0.99] transition-all font-bold"
          >
            <ShoppingCart className="w-5 h-5" />
            Shop Now on QuickMart
          </button>

          <button 
            onClick={handleContinueWithout}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl p-4 flex items-center justify-center gap-2 active:scale-[0.99] transition-all font-semibold"
          >
            Continue Without Ingredients
          </button>
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
          <p className="text-xs text-yellow-800 text-center">
            💡 <strong>Tip:</strong> The recipe might not turn out perfect without these ingredients
          </p>
        </div>
      </div>
    </div>
  );
};

export default StoreScreen;