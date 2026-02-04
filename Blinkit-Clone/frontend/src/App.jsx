import { useState } from 'react';
import { CartProvider } from './CartContext';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import CartFooter from './components/CartFooter';
import { products } from './data';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter products based on category and search
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <CartProvider>
      <div className="app-container">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        
        <main className="main-content">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state-title">No products found</p>
              <p className="empty-state-subtitle">
                Try adjusting your filters or search query
              </p>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>

        <CartFooter />
      </div>
    </CartProvider>
  );
}

export default App;

