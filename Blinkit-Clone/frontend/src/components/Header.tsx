import React from 'react';
import { MapPin, Search, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          {/* Logo */}
          <div className="header-logo">
            <h1>blinkit</h1>
          </div>

          {/* Location */}
          <div className="header-location">
            <MapPin className="header-location-icon" />
            <div>
              <p className="header-location-title">Delivery in 8 minutes</p>
              <p className="header-location-subtitle">Mumbai, Maharashtra</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="header-search">
            <Search className="header-search-icon" />
            <input
              type="text"
              placeholder='Search for "milk"'
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          {/* Login/Cart - Hidden on mobile, shown in footer */}
          <button className="header-cart-btn">
            <ShoppingCart style={{ width: '20px', height: '20px' }} />
            <span>Cart</span>
          </button>
        </div>

        {/* Mobile Location Bar */}
        <div className="header-mobile-location">
          <MapPin className="header-mobile-location-icon" />
          <p>Delivery in 8 minutes</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
