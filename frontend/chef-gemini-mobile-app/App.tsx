import React, { useState, useEffect } from 'react';
import { AppScreen, AnalysisResult, Recipe } from './types';
import CameraScreen from './components/CameraScreen';
import ProcessingScreen from './components/ProcessingScreen';
import IngredientsScreen from './components/IngredientsScreen';
import RecipeScreen from './components/RecipeScreen';
import StoreScreen from './components/StoreScreen';
import CookingScreen from './components/CookingScreen';
import { analyzeFridge } from './services/geminiService';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.SCAN);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [justPurchased, setJustPurchased] = useState(false);

  // Check if returning from Blinkit after purchase
  useEffect(() => {
    const purchaseComplete = localStorage.getItem('chefGemini_purchaseComplete');
    const savedRecipe = localStorage.getItem('chefGemini_recipe');
    
    if (purchaseComplete === 'true' && savedRecipe) {
      try {
        const recipe = JSON.parse(savedRecipe);
        
        // Clear localStorage
        localStorage.removeItem('chefGemini_purchaseComplete');
        localStorage.removeItem('chefGemini_recipe');
        localStorage.removeItem('chefGemini_returnUrl');
        
        // Set the recipe and navigate to cooking screen
        setSelectedRecipe(recipe);
        setJustPurchased(true);
        setCurrentScreen(AppScreen.COOKING);
        
      } catch (e) {
        console.error('Failed to parse saved recipe:', e);
      }
    }
  }, []);

  const handleCapture = async (imageSrc: string, intent: string) => {
    setCurrentScreen(AppScreen.PROCESSING);
    
    // Call Gemini API
    const result = await analyzeFridge(imageSrc, intent);
    
    setAnalysisResult(result);
    setCurrentScreen(AppScreen.INGREDIENTS);
  };

  const handleRetakePhoto = () => {
    setAnalysisResult(null);
    setCurrentScreen(AppScreen.SCAN);
  };

  const handleConfirmIngredients = () => {
    setCurrentScreen(AppScreen.RECIPES);
  };

  const handleBackToIngredients = () => {
    setCurrentScreen(AppScreen.INGREDIENTS);
  };

  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setJustPurchased(false);
    
    if (recipe.missingIngredients.length > 0) {
      setCurrentScreen(AppScreen.STORE);
    } else {
      // Recipe has all ingredients, go to cooking screen
      setCurrentScreen(AppScreen.COOKING);
    }
  };

  const handleBackToRecipes = () => {
    setCurrentScreen(AppScreen.RECIPES);
  };

  const handleContinueToCooking = () => {
    setJustPurchased(false);
    setCurrentScreen(AppScreen.COOKING);
  };

  return (
    <div className="w-full h-full max-w-md mx-auto bg-white shadow-2xl overflow-hidden relative">
      {currentScreen === AppScreen.SCAN && (
        <CameraScreen onCapture={handleCapture} />
      )}
      
      {currentScreen === AppScreen.PROCESSING && (
        <ProcessingScreen />
      )}
      
      {currentScreen === AppScreen.INGREDIENTS && analysisResult && (
        <IngredientsScreen 
          ingredients={analysisResult.ingredients} 
          onConfirm={handleConfirmIngredients} 
          onBack={handleRetakePhoto}
        />
      )}
      
      {currentScreen === AppScreen.RECIPES && analysisResult && (
        <RecipeScreen 
          recipes={analysisResult.recipes} 
          onSelect={handleSelectRecipe} 
          onBack={handleBackToIngredients}
        />
      )}

      {currentScreen === AppScreen.STORE && selectedRecipe && (
        <StoreScreen 
          recipe={selectedRecipe}
          onBack={handleBackToRecipes}
          onContinue={handleContinueToCooking}
        />
      )}

      {currentScreen === AppScreen.COOKING && selectedRecipe && (
        <CookingScreen 
          recipe={selectedRecipe}
          onBack={handleBackToRecipes}
          purchasedIngredients={justPurchased}
        />
      )}
    </div>
  );
};

export default App;