import { useState, useEffect } from 'react';
import { CartProvider } from './CartContext';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import CartFooter from './components/CartFooter';
import PaymentScreen from './components/PaymentScreen';
import { products } from './data';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIngredients, setHighlightedIngredients] = useState([]);
  const [recipeName, setRecipeName] = useState('');
  const [showPayment, setShowPayment] = useState(false);

  // Check for Chef Gemini integration on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const ingredients = urlParams.get('ingredients');
    const recipe = urlParams.get('recipe');
    
    if (ingredients) {
      const ingredientList = ingredients.split(',').map(i => i.trim());
      setHighlightedIngredients(ingredientList);
      setSearchQuery(''); // Show all products, but highlight needed ones
    }
    
    if (recipe) {
      setRecipeName(recipe);
    }
  }, []);

  // Check for payment screen hash
  useEffect(() => {
    const handleHashChange = () => {
      const isPayment = window.location.hash.startsWith('#payment');
      console.log('Hash changed:', window.location.hash, 'showPayment:', isPayment);
      setShowPayment(isPayment);
    };
    
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleShowPayment = () => {
    console.log('handleShowPayment called');
    setShowPayment(true);
  };

  // Improved ingredient matching function - prevents brand name false positives
  const matchesIngredient = (productName, ingredient) => {
    const product = productName.toLowerCase();
    const ing = ingredient.toLowerCase();
    
    // Exclude brand/snack items from cooking ingredient matching
    const snackBrands = ['haldiram', 'lays', 'kurkure', 'parle', 'britannia', 'bisleri', 
                         'coca', 'sprite', 'tropicana', 'red bull', 'bhujia', 'biscuit'];
    const isSnackProduct = snackBrands.some(brand => product.includes(brand));
    
    // Split into words for word-boundary matching
    const productWords = product.split(/[\s-()]+/).filter(w => w.length > 0);
    const ingredientWords = ing.split(/[\s-()]+/).filter(w => w.length > 0);
    
    // Helper: Check if word exists in array (exact match)
    const hasWord = (words, word) => words.some(w => w === word);
    
    // Ignore common cooking descriptors
    const ignoreWords = ['fresh', 'powder', 'seeds', 'oil', 'leaves', 'paste', 'organic', 'natural'];
    const filterSignificant = (words) => words.filter(w => !ignoreWords.includes(w) && w.length >= 3);
    
    const sigProductWords = filterSignificant(productWords);
    const sigIngWords = filterSignificant(ingredientWords);
    
    // Direct exact word match (skip for snacks unless very specific)
    if (sigIngWords.some(w => hasWord(sigProductWords, w))) {
      // If it's a snack, require full ingredient phrase match to avoid false positives
      if (isSnackProduct) {
        return product.includes(ing) || ing.includes(product);
      }
      return true;
    }
    
    // Special mappings for cooking ingredients (skip entirely for snack products)
    if (isSnackProduct) return false;
    
    const mappings = {
      'oil': ['cooking', 'refined', 'vegetable', 'sunflower', 'mustard'],
      'cumin': ['jeera'],
      'jeera': ['cumin'],
      'turmeric': ['haldi'],
      'haldi': ['turmeric'],
      'coriander': ['dhaniya', 'cilantro'],
      'dhaniya': ['coriander', 'cilantro'],
      'salt': ['tata', 'iodized', 'sea'],
      'chili': ['chilli', 'mirch'],
      'chilli': ['chili', 'mirch'],
      'pepper': ['capsicum', 'bell', 'shimla'],
      'capsicum': ['pepper', 'bell'],
      'bell': ['capsicum', 'pepper'],
      'ginger': ['adrak'],
      'adrak': ['ginger'],
      'garlic': ['lahsun'],
      'lahsun': ['garlic'],
      'broccoli': [],
      'carrot': ['gajar'],
      'spinach': ['palak'],
      'palak': ['spinach']
    };
    
    // Check mappings with word-boundary matching
    for (const ingWord of sigIngWords) {
      if (mappings[ingWord]) {
        const alternatives = mappings[ingWord];
        if (alternatives.some(alt => hasWord(productWords, alt))) {
          return true;
        }
      }
    }
    
    // Reverse check: product word in ingredient mappings
    for (const prodWord of sigProductWords) {
      if (mappings[prodWord]) {
        const alternatives = mappings[prodWord];
        if (alternatives.some(alt => hasWord(ingredientWords, alt))) {
          return true;
        }
      }
    }
    
    return false;
  };

  // Filter products based on category and search
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products: highlighted ones first
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aHighlighted = highlightedIngredients.some(ing => matchesIngredient(a.name, ing));
    const bHighlighted = highlightedIngredients.some(ing => matchesIngredient(b.name, ing));
    
    if (aHighlighted && !bHighlighted) return -1;
    if (!aHighlighted && bHighlighted) return 1;
    return 0;
  });

  return (
    <CartProvider>
      {/* Debug info */}
      {console.log('App render - showPayment:', showPayment)}
      
      {showPayment ? (
        <PaymentScreen />
      ) : (
        <div className="app-container">
          <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          
          {/* Chef Gemini Banner */}
          {recipeName && (
            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '12px 20px',
              fontSize: '14px',
              fontWeight: '500',
              textAlign: 'center',
              borderBottom: '2px solid rgba(255,255,255,0.2)'
            }}>
              🍳 Shopping for: <strong>{recipeName}</strong>
              {highlightedIngredients.length > 0 && (
                <span style={{ opacity: 0.9, marginLeft: '8px' }}>
                  ({highlightedIngredients.length} ingredients needed)
                </span>
              )}
            </div>
          )}
          
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          
          <main className="main-content">
            {sortedProducts.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state-title">No products found</p>
                <p className="empty-state-subtitle">
                  Try adjusting your filters or search query
                </p>
              </div>
            ) : (
              <div className="product-grid">
                {sortedProducts.map((product) => {
                  const isHighlighted = highlightedIngredients.some(ingredient =>
                    matchesIngredient(product.name, ingredient)
                  );
                  return (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      isHighlighted={isHighlighted}
                    />
                  );
                })}
              </div>
            )}
          </main>

          <CartFooter recipeName={recipeName} onShowPayment={handleShowPayment} />
        </div>
      )}
    </CartProvider>
  );
}

export default App;

