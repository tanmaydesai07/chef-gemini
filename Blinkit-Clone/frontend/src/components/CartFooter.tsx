import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../CartContext';

interface CartFooterProps {
  recipeName?: string;
  onShowPayment?: () => void;
}

const CartFooter: React.FC<CartFooterProps> = ({ recipeName, onShowPayment }) => {
  const { getTotalItems, getTotalPrice } = useCart();
  
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  const handleCheckout = () => {
    // Check if this came from Chef Gemini
    const returnUrl = localStorage.getItem('chefGemini_returnUrl');
    
    console.log('Cart checkout clicked', { returnUrl, totalPrice, totalItems });
    
    if (returnUrl) {
      // Chef Gemini integration flow - show confirmation first
      const confirmed = window.confirm(
        `🛒 Order Summary\n\nTotal: ₹${totalPrice}\n${totalItems} items\n\n💳 Proceed to payment?`
      );
      
      if (confirmed) {
        // Store payment details for mock payment screen
        const upiId = 'quickmart@paytm';
        const merchantName = 'QuickMart';
        const upiLink = `upi://pay?pa=${upiId}&pn=${merchantName}&am=${totalPrice}&cu=INR&tn=Chef%20Gemini%20Order`;
        
        localStorage.setItem('chefGemini_paymentAmount', totalPrice.toString());
        localStorage.setItem('chefGemini_upiLink', upiLink);
        localStorage.setItem('chefGemini_itemCount', totalItems.toString());
        
        console.log('Showing payment screen...');
        
        // Trigger payment screen
        if (onShowPayment) {
          onShowPayment();
        } else {
          // Fallback: use hash
          window.location.hash = `payment?amount=${totalPrice}&items=${totalItems}`;
        }
      }
    } else {
      // Regular Blinkit checkout (mock UPI flow)
      const confirmed = window.confirm(
        `💳 Proceed to payment?\n\nTotal: ₹${totalPrice}`
      );
      
      if (confirmed) {
        const upiLink = `upi://pay?pa=quickmart@paytm&pn=QuickMart&am=${totalPrice}&cu=INR`;
        alert(`✅ Payment successful! Total: ₹${totalPrice}`);
        // In production, would open UPI app: window.location.href = upiLink;
      }
    }
  };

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
            <button className="cart-footer-btn" onClick={handleCheckout}>
              {recipeName ? 'Buy & Return' : 'View Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartFooter;
