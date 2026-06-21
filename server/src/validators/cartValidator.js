import { body, param } from 'express-validator';

export const addToCartValidator = [
  body('productId').isMongoId().withMessage('Valid product ID is required'),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
];

export const updateCartValidator = [
  param('productId').isMongoId().withMessage('Valid product ID is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
];

export const productIdParamValidator = [
  param('productId').isMongoId().withMessage('Valid product ID is required'),
];
