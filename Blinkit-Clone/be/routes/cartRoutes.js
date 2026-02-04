import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { products } from '../data.js';

const router = express.Router();

// In-memory storage for carts (in production, use a database)
const carts = new Map();

// GET cart by session ID
router.get('/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const cart = carts.get(sessionId) || { items: [], total: 0 };
    
    res.json({ success: true, data: cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ADD item to cart
router.post('/:sessionId/add', (req, res) => {
  try {
    const { sessionId } = req.params;
    const { productId, quantity = 1 } = req.body;
    
    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }
    
    const product = products.find(p => p.id === parseInt(productId));
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    let cart = carts.get(sessionId) || { items: [], total: 0 };
    
    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(item => item.product.id === product.id);
    
    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({
        id: uuidv4(),
        product,
        quantity
      });
    }
    
    // Calculate total
    cart.total = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    carts.set(sessionId, cart);
    
    res.json({ success: true, data: cart, message: 'Item added to cart' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE cart item quantity
router.put('/:sessionId/update', (req, res) => {
  try {
    const { sessionId } = req.params;
    const { productId, quantity } = req.body;
    
    if (!productId || quantity === undefined) {
      return res.status(400).json({ success: false, message: 'Product ID and quantity are required' });
    }
    
    let cart = carts.get(sessionId);
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }
    
    const itemIndex = cart.items.findIndex(item => item.product.id === parseInt(productId));
    
    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }
    
    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }
    
    // Recalculate total
    cart.total = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    carts.set(sessionId, cart);
    
    res.json({ success: true, data: cart, message: 'Cart updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// REMOVE item from cart
router.delete('/:sessionId/remove/:productId', (req, res) => {
  try {
    const { sessionId, productId } = req.params;
    
    let cart = carts.get(sessionId);
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }
    
    const itemIndex = cart.items.findIndex(item => item.product.id === parseInt(productId));
    
    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }
    
    cart.items.splice(itemIndex, 1);
    
    // Recalculate total
    cart.total = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    carts.set(sessionId, cart);
    
    res.json({ success: true, data: cart, message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// CLEAR entire cart
router.delete('/:sessionId/clear', (req, res) => {
  try {
    const { sessionId } = req.params;
    
    carts.delete(sessionId);
    
    res.json({ success: true, message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
