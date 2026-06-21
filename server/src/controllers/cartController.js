import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as cartService from '../services/cartService.js';

export const getCart = asyncHandler(async (req, res) => {
  const cart = await cartService.getOrCreateCart(req.user.id);
  res.json(new ApiResponse(200, cart));
});

export const addItem = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const cart = await cartService.addToCart(req.user.id, productId, quantity);
  res.json(new ApiResponse(200, cart, 'Item added to cart'));
});

export const updateItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const cart = await cartService.updateCartItem(
    req.user.id,
    req.params.productId,
    quantity
  );
  res.json(new ApiResponse(200, cart, 'Cart updated'));
});

export const removeItem = asyncHandler(async (req, res) => {
  const cart = await cartService.removeFromCart(req.user.id, req.params.productId);
  res.json(new ApiResponse(200, cart, 'Item removed from cart'));
});

export const clearCartItems = asyncHandler(async (req, res) => {
  const cart = await cartService.clearCart(req.user.id);
  res.json(new ApiResponse(200, cart, 'Cart cleared'));
});
