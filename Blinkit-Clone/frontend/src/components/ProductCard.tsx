import React from 'react';
import { Clock, Plus, Minus } from 'lucide-react';
import { Product } from '../data';
import { useCart } from '../CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cart, addToCart, increaseQuantity, decreaseQuantity } = useCart();
  
  const cartItem = cart.find(item => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <div className="product-card">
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
