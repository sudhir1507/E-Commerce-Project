import { Router } from 'express';
import * as cartController from '../controllers/cartController.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  addToCartValidator,
  updateCartValidator,
  productIdParamValidator,
} from '../validators/cartValidator.js';

const router = Router();

router.use(authenticate);

router.get('/', cartController.getCart);
router.post('/items', addToCartValidator, validate, cartController.addItem);
router.patch('/items/:productId', updateCartValidator, validate, cartController.updateItem);
router.delete('/items/:productId', productIdParamValidator, validate, cartController.removeItem);
router.delete('/', cartController.clearCartItems);

export default router;
