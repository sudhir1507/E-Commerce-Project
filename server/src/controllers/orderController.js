import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as orderService from '../services/orderService.js';
import { ROLES } from '../constants/roles.js';

export const createOrder = asyncHandler(async (req, res) => {
  const order = await orderService.createOrder(req.user.id, req.body);
  res.status(201).json(new ApiResponse(201, order, 'Order placed successfully'));
});

export const getOrders = asyncHandler(async (req, res) => {
  const result = await orderService.getUserOrders(req.user.id, req.query);
  res.json(new ApiResponse(200, result));
});

export const getOrder = asyncHandler(async (req, res) => {
  const isAdmin = req.user.role === ROLES.ADMIN;
  const order = await orderService.getOrderById(req.user.id, req.params.orderId, isAdmin);
  res.json(new ApiResponse(200, order));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const order = await orderService.updateOrderStatus(req.params.orderId, req.body.status);
  res.json(new ApiResponse(200, order, 'Order status updated'));
});
