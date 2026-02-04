import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../CartContext';

const CartFooter: React.FC = () => {
  const { getTotalItems, getTotalPrice } = useCart();
  
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  if (totalItems === 0) return null;

  return (
    <div className="cart-footer">
      <div className="cart-footer-container">
        <div className="cart-footer-content">
          <div className="cart-footer-left">
            <div className="cart-footer-icon">
              <ShoppingBag />
            </div>
            <div>
              <p className="cart-footer-items">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </p>
              <p className="cart-footer-delivery">+ delivery charges</p>
            </div>
          </div>
          
          <div className="cart-footer-right">
            <div className="cart-footer-total">
              <p className="cart-footer-price">₹{totalPrice}</p>
              <p className="cart-footer-total-label">Total</p>
            </div>
            <button className="cart-footer-btn">
              View Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartFooter;
