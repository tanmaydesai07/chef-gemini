import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, Copy, Loader2 } from 'lucide-react';

const PaymentScreen = () => {
  console.log('PaymentScreen rendering...');
  
  const [amount, setAmount] = useState('0');
  const [items, setItems] = useState('0');
  const [upiLink, setUpiLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    // Get payment details from localStorage
    const savedAmount = localStorage.getItem('chefGemini_paymentAmount') || '0';
    const savedItems = localStorage.getItem('chefGemini_itemCount') || '0';
    const savedUpiLink = localStorage.getItem('chefGemini_upiLink') || '';
    
    console.log('Payment details loaded:', { savedAmount, savedItems, savedUpiLink });
    
    setAmount(savedAmount);
    setItems(savedItems);
    setUpiLink(savedUpiLink);
  }, []);

  const handleCopyUPI = () => {
    navigator.clipboard.writeText('quickmart@paytm');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePayNow = () => {
    setProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      setPaymentSuccess(true);

      // Mark purchase as complete
      localStorage.setItem('chefGemini_purchaseComplete', 'true');

      // Redirect back to Chef Gemini after showing success
      setTimeout(() => {
        const returnUrl = localStorage.getItem('chefGemini_returnUrl');
        if (returnUrl) {
          // Clear payment details
          localStorage.removeItem('chefGemini_paymentAmount');
          localStorage.removeItem('chefGemini_upiLink');
          localStorage.removeItem('chefGemini_itemCount');
          
          window.location.href = returnUrl;
        }
      }, 2000);
    }, 2000);
  };

  const handleBack = () => {
    window.history.back();
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h1>
          <p className="text-gray-600 mb-6">
            ₹{amount} paid successfully
          </p>
          <div className="bg-green-50 rounded-xl p-4 border border-green-200">
            <p className="text-sm text-green-800">
              🚚 Your ingredients will arrive in 8 minutes
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-6">
            Redirecting back to Chef Gemini...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-3 sticky top-0 z-10">
        <button 
          onClick={handleBack}
          className="p-2 -ml-2 hover:bg-gray-100 rounded-full"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-gray-800">Complete Payment</h1>
          <p className="text-xs text-gray-500">Powered by UPI</p>
        </div>
      </div>

      <div className="p-6 max-w-md mx-auto space-y-6">
        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h2 className="text-sm font-semibold text-gray-500 uppercase mb-4">Order Summary</h2>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Items</span>
            <span className="font-semibold text-gray-800">{items} items</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Delivery</span>
            <span className="font-semibold text-green-600">FREE</span>
          </div>
          <div className="border-t border-gray-200 mt-4 pt-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-800">Total Amount</span>
              <span className="text-2xl font-bold text-gray-900">₹{amount}</span>
            </div>
          </div>
        </div>

        {/* UPI Payment Section */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">💳</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">Pay with UPI</h2>
              <p className="text-xs text-gray-500">Fast & Secure</p>
            </div>
          </div>

          {/* UPI ID Display */}
          <div className="bg-gray-50 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">UPI ID</p>
                <p className="font-mono font-semibold text-gray-800">quickmart@paytm</p>
              </div>
              <button
                onClick={handleCopyUPI}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                {copied ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                ) : (
                  <Copy className="w-5 h-5 text-gray-600" />
                )}
              </button>
            </div>
          </div>

          {/* Payment Instructions */}
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 mb-4">
            <p className="text-xs text-blue-800 leading-relaxed">
              <strong>DEMO MODE:</strong> This is a mock payment for the hackathon. 
              In production, clicking "Pay Now" would open your UPI app (Google Pay, PhonePe, Paytm, etc.) 
              to complete the payment.
            </p>
          </div>

          {/* Mock UPI Link Display */}
          <details className="mb-4">
            <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
              View UPI Payment Link
            </summary>
            <div className="mt-2 p-3 bg-gray-100 rounded-lg">
              <code className="text-xs text-gray-700 break-all">
                {upiLink || 'upi://pay?pa=quickmart@paytm&pn=QuickMart&am=' + amount + '&cu=INR'}
              </code>
            </div>
          </details>
        </div>

        {/* Pay Now Button */}
        <button
          onClick={handlePayNow}
          disabled={processing}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl p-4 font-bold text-lg shadow-lg shadow-purple-500/30 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {processing ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              Processing Payment...
            </>
          ) : (
            <>
              💳 Pay ₹{amount} Now
            </>
          )}
        </button>

        {/* Security Note */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            🔒 Secure payment powered by UPI
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentScreen;
