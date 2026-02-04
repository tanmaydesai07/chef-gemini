import express from 'express';
import { products, categories } from '../data.js';

const router = express.Router();

// GET all products
router.get('/', (req, res) => {
  try {
    const { category } = req.query;
    
    if (category && category !== 'All') {
      const filteredProducts = products.filter(p => p.category === category);
      return res.json({ success: true, data: filteredProducts });
    }
    
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET product by ID
router.get('/:id', (req, res) => {
  try {
    const product = products.find(p => p.id === parseInt(req.params.id));
    
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET all categories
router.get('/categories/all', (req, res) => {
  try {
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
