import React, { useState } from 'react';
import { Recipe } from '../types';
import { ArrowLeft, Youtube, ChefHat, Clock, Users } from 'lucide-react';

interface Props {
  recipe: Recipe;
  onBack: () => void;
  purchasedIngredients?: boolean;
}

const CookingScreen: React.FC<Props> = ({ recipe, onBack, purchasedIngredients = false }) => {
  const [showVideo, setShowVideo] = useState(false);

  // Mock YouTube video ID (in production, Gemini would find the best video)
  const getYoutubeVideoId = (recipeName: string) => {
    // Mock mapping - in production this would come from Gemini API
    const videoMap: Record<string, string> = {
      'default': 'dQw4w9WgXcQ'
    };
    return videoMap[recipeName.toLowerCase()] || videoMap['default'];
  };

  const videoId = getYoutubeVideoId(recipe.name);

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-3 z-10">
        <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-gray-800">{recipe.name}</h1>
          <p className="text-xs text-gray-500">Chef Gemini is guiding you</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Purchase Success Banner */}
        {purchasedIngredients && (
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-5 shadow-lg">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">✓</span>
              </div>
              <div>
                <h2 className="font-bold text-lg mb-1">Ingredients Ordered!</h2>
                <p className="text-sm text-green-50">
                  🚚 Your items will arrive in 8 minutes. You can start prep now or wait!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Recipe Info Card */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Recipe Details</h2>
            <span className="bg-brand-100 text-brand-700 text-xs font-bold px-3 py-1 rounded-full">
              {recipe.matchPercentage}% Match
            </span>
          </div>
          
          <p className="text-sm text-gray-600 mb-4">{recipe.description}</p>
          
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4" />
              <span>30 mins</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="w-4 h-4" />
              <span>2 servings</span>
            </div>
          </div>
        </div>

        {/* Video Tutorial Section */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <Youtube className="w-5 h-5 text-red-600" />
            <h2 className="text-lg font-bold text-gray-800">Video Tutorial</h2>
          </div>
          
          {!showVideo ? (
            <button
              onClick={() => setShowVideo(true)}
              className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl p-4 flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] transition-all font-bold"
            >
              <Youtube className="w-5 h-5" />
              Watch Step-by-Step Tutorial
            </button>
          ) : (
            <div className="space-y-3">
              <div className="relative pb-[56.25%] bg-gray-100 rounded-xl overflow-hidden">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title="Recipe Tutorial"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="text-xs text-gray-500 text-center">
                Gemini found the best tutorial for you
              </p>
            </div>
          )}
        </div>

        {/* Live Supervision Placeholder */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-100">
          <div className="flex items-start gap-3">
            <ChefHat className="w-6 h-6 text-purple-600 mt-1" />
            <div>
              <h3 className="text-sm font-bold text-purple-900 mb-1">
                Coming Soon: Live Sous-Chef
              </h3>
              <p className="text-xs text-purple-700 leading-relaxed">
                Gemini will watch you cook through your camera and give real-time safety tips 
                and guidance. Tap to ask questions like "Are these onions chopped well?" 
                or "Is this batter too thick?"
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pb-6">
          <button 
            className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl p-4 flex items-center justify-center gap-2 shadow-lg shadow-green-500/30 active:scale-[0.99] transition-all font-bold"
          >
            <ChefHat className="w-5 h-5" />
            Start Cooking
          </button>

          <button 
            onClick={onBack}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl p-4 flex items-center justify-center gap-2 active:scale-[0.99] transition-all font-semibold"
          >
            Choose Different Recipe
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookingScreen;
