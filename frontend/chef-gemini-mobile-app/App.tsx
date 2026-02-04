import React, { useState } from 'react';
import { AppScreen, AnalysisResult, Recipe } from './types';
import CameraScreen from './components/CameraScreen';
import ProcessingScreen from './components/ProcessingScreen';
import IngredientsScreen from './components/IngredientsScreen';
import RecipeScreen from './components/RecipeScreen';
import StoreScreen from './components/StoreScreen';
import { analyzeFridge } from './services/geminiService';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.SCAN);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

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
    
    if (recipe.missingIngredients.length > 0) {
      setCurrentScreen(AppScreen.STORE);
    } else {
      // Mock "Start Cooking" state - just alert for demo
      alert("Let's cook! Opening recipe steps...");
    }
  };

  const handleBackToRecipes = () => {
    setCurrentScreen(AppScreen.RECIPES);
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
        />
      )}
    </div>
  );
};

export default App;