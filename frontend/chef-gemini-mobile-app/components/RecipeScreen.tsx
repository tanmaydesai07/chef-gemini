import React from 'react';
import { Recipe } from '../types';
import { ChefHat, AlertTriangle, ChevronRight, ArrowLeft } from 'lucide-react';

interface Props {
  recipes: Recipe[];
  onSelect: (recipe: Recipe) => void;
  onBack: () => void;
}

const RecipeScreen: React.FC<Props> = ({ recipes, onSelect, onBack }) => {
  // Split into primary (user intent or best match) and others
  const primaryRecipe = recipes.find(r => r.isUserIntent) || recipes[0];
  const otherRecipes = recipes.filter(r => r.id !== primaryRecipe.id);

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="p-6 pb-2 bg-white z-10">
        <button 
          onClick={onBack}
          className="mb-2 p-2 -ml-3 hover:bg-gray-100 rounded-full inline-flex items-center justify-center transition-colors"
          aria-label="Back to ingredients"
        >
           <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">What to cook?</h1>
        <p className="text-sm text-gray-500 mt-1">Curated for your ingredients</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Primary Recommendation */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-brand-600 uppercase tracking-wide px-1">
            {primaryRecipe.isUserIntent ? 'You Asked For' : 'Top Suggestion'}
          </div>
          <div 
            onClick={() => onSelect(primaryRecipe)}
            className="bg-white rounded-2xl p-5 shadow-md border border-brand-100 relative overflow-hidden active:scale-[0.98] transition-transform"
          >
            <div className="flex justify-between items-start mb-2">
              <h2 className="text-xl font-bold text-gray-800">{primaryRecipe.name}</h2>
              <span className="bg-brand-100 text-brand-700 text-xs font-bold px-2 py-1 rounded-lg">
                {primaryRecipe.matchPercentage}% Match
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-4 line-clamp-2">{primaryRecipe.description}</p>
            
            {primaryRecipe.missingIngredients.length > 0 ? (
              <div className="bg-orange-50 rounded-xl p-3 border border-orange-100">
                <div className="flex items-center gap-2 text-orange-700 text-xs font-bold mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  Missing {primaryRecipe.missingIngredients.length} Items
                </div>
                <div className="flex flex-wrap gap-1">
                  {primaryRecipe.missingIngredients.map((item, i) => (
                    <span key={i} className="text-xs bg-white text-orange-800 px-2 py-1 rounded border border-orange-200">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
               <div className="bg-green-50 rounded-xl p-3 border border-green-100 flex items-center gap-2 text-green-700 text-sm font-medium">
                  <ChefHat className="w-5 h-5" />
                  Ready to cook!
               </div>
            )}
            
            <button className="mt-4 w-full bg-black text-white py-3 rounded-lg text-sm font-semibold hover:bg-gray-800">
              {primaryRecipe.missingIngredients.length > 0 ? 'Buy Missing Ingredients' : 'Start Cooking'}
            </button>
          </div>
        </div>

        {/* Other Options */}
        {otherRecipes.length > 0 && (
          <div className="space-y-3">
             <div className="text-xs font-bold text-gray-400 uppercase tracking-wide px-1">
               Also Possible
             </div>
             {otherRecipes.map(recipe => (
               <div 
                key={recipe.id}
                onClick={() => onSelect(recipe)}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between active:bg-gray-50"
               >
                 <div className="flex-1">
                   <h3 className="font-semibold text-gray-800">{recipe.name}</h3>
                   <div className="flex items-center gap-2 mt-1">
                      {recipe.missingIngredients.length === 0 ? (
                        <span className="text-xs text-green-600 font-medium">Ready to cook</span>
                      ) : (
                        <span className="text-xs text-orange-600 font-medium">Missing {recipe.missingIngredients.length} items</span>
                      )}
                   </div>
                 </div>
                 <ChevronRight className="w-5 h-5 text-gray-300" />
               </div>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeScreen;