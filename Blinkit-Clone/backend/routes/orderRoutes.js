import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// In-memory storage for orders (in production, use a database)
const orders = new Map();
const userOrders = new Map(); // Map userId to their order IDs

// CREATE new order
router.post('/create', (req, res) => {
  try {
    const { 
      userId,
      sessionId, 
      items, 
      deliveryAddress, 
      paymentMethod,
      totalAmount,
      deliveryFee = 0,
      platformFee = 0
    } = req.body;
    
    // Validation
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }
    
    if (!deliveryAddress) {
      return res.status(400).json({ success: false, message: 'Delivery address is required' });
    }
    
    if (paymentMethod !== 'COD') {
      return res.status(400).json({ success: false, message: 'Only COD payment is supported currently' });
    }
    
    // Calculate final amount
    const itemsTotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const finalAmount = itemsTotal + deliveryFee + platformFee;
    
    // Create order
    const orderId = uuidv4();
    const order = {
      id: orderId,
      userId: userId || sessionId,
      items,
      deliveryAddress,
      paymentMethod,
      paymentStatus: 'PENDING', // COD payment will be pending until delivery
      itemsTotal,
      deliveryFee,
      platformFee,
      totalAmount: finalAmount,
      status: 'PLACED',
      orderDate: new Date().toISOString(),
      estimatedDelivery: calculateEstimatedDelivery(),
      trackingHistory: [
        {
          status: 'PLACED',
          timestamp: new Date().toISOString(),
          message: 'Order has been placed successfully'
        }
      ]
    };
    
    // Store order
    orders.set(orderId, order);
    
    // Track user orders
    const currentUserId = userId || sessionId;
    if (!userOrders.has(currentUserId)) {
      userOrders.set(currentUserId, []);
    }
    userOrders.get(currentUserId).push(orderId);
    
    res.status(201).json({ 
      success: true, 
      data: order,
      message: 'Order placed successfully' 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET order by ID
router.get('/:orderId', (req, res) => {
  try {
    const { orderId } = req.params;
    const order = orders.get(orderId);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    
    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET all orders for a user
router.get('/user/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const orderIds = userOrders.get(userId) || [];
    
    const userOrderList = orderIds
      .map(id => orders.get(id))
      .filter(order => order !== undefined)
      .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
    
    res.json({ success: true, data: userOrderList });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE order status (for admin/delivery)
router.put('/:orderId/status', (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, message } = req.body;
    
    const order = orders.get(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    
    const validStatuses = ['PLACED', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }
    
    order.status = status;
    
    // Update payment status for COD when delivered
    if (status === 'DELIVERED' && order.paymentMethod === 'COD') {
      order.paymentStatus = 'COMPLETED';
    }
    
    // Add to tracking history
    order.trackingHistory.push({
      status,
      timestamp: new Date().toISOString(),
      message: message || `Order status updated to ${status}`
    });
    
    orders.set(orderId, order);
    
    res.json({ 
      success: true, 
      data: order,
      message: 'Order status updated' 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// CANCEL order
router.put('/:orderId/cancel', (req, res) => {
  try {
    const { orderId } = req.params;
    const { reason } = req.body;
    
    const order = orders.get(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    
    // Only allow cancellation if order is not out for delivery or delivered
    if (['OUT_FOR_DELIVERY', 'DELIVERED'].includes(order.status)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot cancel order at this stage' 
      });
    }
    
    order.status = 'CANCELLED';
    order.paymentStatus = 'CANCELLED';
    order.trackingHistory.push({
      status: 'CANCELLED',
      timestamp: new Date().toISOString(),
      message: reason || 'Order cancelled by user'
    });
    
    orders.set(orderId, order);
    
    res.json({ 
      success: true, 
      data: order,
      message: 'Order cancelled successfully' 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Helper function to calculate estimated delivery
function calculateEstimatedDelivery() {
  const now = new Date();
  // Estimate delivery in 30-45 minutes
  now.setMinutes(now.getMinutes() + 35);
  return now.toISOString();
}

export default router;
