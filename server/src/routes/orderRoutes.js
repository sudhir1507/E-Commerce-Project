import { Router } from 'express';
import * as orderController from '../controllers/orderController.js';
import { authenticate } from '../middleware/auth.js';
import { isAdmin } from '../middleware/authorize.js';
import { validate } from '../middleware/validate.js';
import { createOrderValidator, orderIdValidator } from '../validators/orderValidator.js';

const router = Router();

router.use(authenticate);

router.post('/', createOrderValidator, validate, orderController.createOrder);
router.get('/', orderController.getOrders);
router.get('/:orderId', orderIdValidator, validate, orderController.getOrder);
router.patch('/:orderId/status', isAdmin, orderIdValidator, validate, orderController.updateStatus);

export default router;
