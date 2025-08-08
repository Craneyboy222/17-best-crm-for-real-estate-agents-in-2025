import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { logError } from '../middleware/logging';
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/productController';

const router = express.Router();

// Middleware for validating request
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Routes
router.get('/', authenticate, authorize('read:products'), async (req, res) => {
  try {
    const products = await getProducts();
    res.status(200).json(products);
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/:id', authenticate, authorize('read:products'), param('id').isInt(), validateRequest, async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.post('/', authenticate, authorize('create:products'),
  body('name').isString(),
  body('description').isString(),
  body('price').isDecimal(),
  validateRequest,
  async (req, res) => {
    try {
      const product = await createProduct(req.body);
      res.status(201).json(product);
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

router.put('/:id', authenticate, authorize('update:products'),
  param('id').isInt(),
  body('name').optional().isString(),
  body('description').optional().isString(),
  body('price').optional().isDecimal(),
  validateRequest,
  async (req, res) => {
    try {
      const product = await updateProduct(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(200).json(product);
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

router.delete('/:id', authenticate, authorize('delete:products'), param('id').isInt(), validateRequest, async (req, res) => {
  try {
    const product = await deleteProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(204).send();
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

export default router;
