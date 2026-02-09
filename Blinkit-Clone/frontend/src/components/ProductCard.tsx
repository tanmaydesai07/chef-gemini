import React from 'react';
import { Clock, Plus, Minus } from 'lucide-react';
import { Product } from '../data';
import { useCart } from '../CartContext';

interface ProductCardProps {
  product: Product;
  isHighlighted?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isHighlighted = false }) => {
  const { cart, addToCart, increaseQuantity, decreaseQuantity } = useCart();
  
  const cartItem = cart.find(item => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <div className="product-card" style={isHighlighted ? {
      border: '2px solid #10b981',
      boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)',
      position: 'relative'
    } : {}}>
      {/* Chef Gemini Badge */}
      {isHighlighted && (
        <div style={{
          position: 'absolute',
          top: '8px',
          left: '8px',
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          color: 'white',
          padding: '4px 10px',
          borderRadius: '12px',
          fontSize: '11px',
          fontWeight: '700',
          zIndex: 10,
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          🍳 Needed
        </div>
      )}
      {/* Image Container */}
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
        {/* Delivery Time Badge */}
        <div className="product-time-badge">
          <Clock className="product-time-icon" />
          <span className="product-time-text">{product.time}</span>
        </div>
        {/* Discount Badge */}
        {product.discount && (
          <div className="product-discount-badge">
            {product.discount}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="product-info">
        <h3 className="product-name">
          {product.name}
        </h3>
        <p className="product-weight">{product.weight}</p>

        {/* Price Section */}
        <div className="product-footer">
          <div className="product-price-section">
            <span className="product-price">₹{product.price}</span>
            {product.originalPrice !== product.price && (
              <span className="product-original-price">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          {/* Add to Cart Button / Counter */}
          {quantity === 0 ? (
            <button
              onClick={() => addToCart(product)}
              className="product-add-btn"
            >
              <Plus style={{ width: '16px', height: '16px' }} />
              ADD
            </button>
          ) : (
            <div className="product-quantity-control">
              <button
                onClick={() => decreaseQuantity(product.id)}
                className="product-quantity-btn"
              >
                <Minus />
              </button>
              <span className="product-quantity-value">{quantity}</span>
              <button
                onClick={() => increaseQuantity(product.id)}
                className="product-quantity-btn"
              >
                <Plus />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
