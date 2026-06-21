import { body, param } from 'express-validator';

export const createOrderValidator = [
  body('paymentMethod')
    .optional()
    .isIn(['card', 'cod', 'upi'])
    .withMessage('Invalid payment method'),
  body('shippingAddress.fullName').notEmpty().withMessage('Full name is required'),
  body('shippingAddress.address').notEmpty().withMessage('Address is required'),
  body('shippingAddress.city').notEmpty().withMessage('City is required'),
  body('shippingAddress.state').notEmpty().withMessage('State is required'),
  body('shippingAddress.postalCode').notEmpty().withMessage('Postal code is required'),
  body('shippingAddress.country').notEmpty().withMessage('Country is required'),
  body('shippingAddress.phone').notEmpty().withMessage('Phone is required'),
];

export const orderIdValidator = [
  param('orderId').isMongoId().withMessage('Valid order ID is required'),
];
