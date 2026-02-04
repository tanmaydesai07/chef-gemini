import express from 'express';

const router = express.Router();

// Verify COD payment availability
router.post('/cod/verify', (req, res) => {
  try {
    const { amount, pincode } = req.body;
    
    // Check if COD is available for the pincode
    // In production, you would check against a list of serviceable pincodes
    const serviceable = true; // For now, all pincodes are serviceable
    
    // COD limits
    const minAmount = 50;
    const maxAmount = 10000;
    
    if (amount < minAmount) {
      return res.json({
        success: false,
        message: `Minimum order amount for COD is ₹${minAmount}`
      });
    }
    
    if (amount > maxAmount) {
      return res.json({
        success: false,
        message: `Maximum order amount for COD is ₹${maxAmount}`
      });
    }
    
    if (!serviceable) {
      return res.json({
        success: false,
        message: 'COD is not available in your area'
      });
    }
    
    res.json({
      success: true,
      message: 'COD is available',
      data: {
        available: true,
        minAmount,
        maxAmount
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get payment methods
router.get('/methods', (req, res) => {
  try {
    const paymentMethods = [
      {
        id: 'cod',
        name: 'Cash on Delivery',
        type: 'COD',
        description: 'Pay with cash when your order arrives',
        available: true,
        minAmount: 50,
        maxAmount: 10000
      }
      // Future payment methods can be added here
      // {
      //   id: 'upi',
      //   name: 'UPI',
      //   type: 'ONLINE',
      //   description: 'Pay using UPI apps',
      //   available: false
      // }
    ];
    
    res.json({ success: true, data: paymentMethods });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
