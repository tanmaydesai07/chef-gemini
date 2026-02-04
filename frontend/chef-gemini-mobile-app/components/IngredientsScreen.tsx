import React from 'react';
import { Ingredient } from '../types';
import { Check, AlertCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface Props {
  ingredients: Ingredient[];
  onConfirm: () => void;
  onBack: () => void;
}

const IngredientsScreen: React.FC<Props> = ({ ingredients, onConfirm, onBack }) => {
  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="p-6 pb-2 bg-white shadow-sm z-10">
        <button 
          onClick={onBack}
          className="mb-2 p-2 -ml-3 hover:bg-gray-100 rounded-full inline-flex items-center justify-center transition-colors"
          aria-label="Go back to camera"
        >
           <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Ingredients Found</h1>
        <p className="text-sm text-gray-500 mt-1">Based on your fridge scan</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex flex-wrap gap-2">
          {ingredients.map((ing, idx) => (
            <div 
              key={idx}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium
                ${ing.confidence === 'high' 
                  ? 'bg-white border-gray-200 text-gray-800' 
                  : 'bg-yellow-50 border-yellow-200 text-yellow-800'}
              `}
            >
              <span>{ing.name}</span>
              {ing.confidence === 'low' && (
                <AlertCircle className="w-3 h-3 text-yellow-600" />
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-4 bg-brand-50 rounded-2xl border border-brand-100 flex items-start gap-3">
           <div className="w-6 h-6 bg-brand-100 rounded-full flex items-center justify-center shrink-0">
             <Check className="w-3 h-3 text-brand-600" />
           </div>
           <div>
             <h3 className="text-sm font-bold text-brand-900">AI Analysis Complete</h3>
             <p className="text-xs text-brand-700 mt-1">
               I've identified {ingredients.length} items. I can suggest recipes now.
             </p>
           </div>
        </div>
      </div>

      <div className="p-6 bg-white border-t border-gray-100">
        <button 
          onClick={onConfirm}
          className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-brand-500/30 transition-all"
        >
          See Recipes
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default IngredientsScreen;