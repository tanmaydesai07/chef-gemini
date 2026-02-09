export enum AppScreen {
  SCAN = 'SCAN',
  PROCESSING = 'PROCESSING',
  INGREDIENTS = 'INGREDIENTS',
  RECIPES = 'RECIPES',
  STORE = 'STORE',
  COOKING = 'COOKING'
}

export interface Ingredient {
  name: string;
  confidence: 'high' | 'medium' | 'low';
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  missingIngredients: string[];
  matchPercentage: number;
  isUserIntent?: boolean; // True if this was specifically requested by user
}

export interface AnalysisResult {
  ingredients: Ingredient[];
  recipes: Recipe[];
}

export interface StoreItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageColor: string; // Placeholder color
}