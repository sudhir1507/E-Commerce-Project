import { Cart } from '../models/Cart.js';
import { Product } from '../models/Product.js';
import { ApiError } from '../utils/ApiError.js';

const populateCart = (query) =>
  query.populate({
    path: 'items.product',
    select: 'name slug price images stock isActive',
  });

export const getOrCreateCart = async (userId) => {
  let cart = await populateCart(Cart.findOne({ user: userId }));
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
    cart = await populateCart(Cart.findById(cart._id));
  }
  return cart;
};

export const addToCart = async (userId, productId, quantity = 1) => {
  const product = await Product.findOne({ _id: productId, isActive: true });
  if (!product) throw new ApiError(404, 'Product not found');
  if (product.stock < quantity) throw new ApiError(400, 'Insufficient stock');

  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = new Cart({ user: userId, items: [] });
  }

  const existingIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );

  if (existingIndex > -1) {
    const newQty = cart.items[existingIndex].quantity + quantity;
    if (product.stock < newQty) throw new ApiError(400, 'Insufficient stock');
    cart.items[existingIndex].quantity = newQty;
    cart.items[existingIndex].price = product.price;
  } else {
    cart.items.push({ product: productId, quantity, price: product.price });
  }

  await cart.save();
  return populateCart(Cart.findById(cart._id));
};

export const updateCartItem = async (userId, productId, quantity) => {
  const product = await Product.findOne({ _id: productId, isActive: true });
  if (!product) throw new ApiError(404, 'Product not found');
  if (product.stock < quantity) throw new ApiError(400, 'Insufficient stock');

  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw new ApiError(404, 'Cart not found');

  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );
  if (itemIndex === -1) throw new ApiError(404, 'Item not in cart');

  cart.items[itemIndex].quantity = quantity;
  cart.items[itemIndex].price = product.price;
  await cart.save();

  return populateCart(Cart.findById(cart._id));
};

export const removeFromCart = async (userId, productId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw new ApiError(404, 'Cart not found');

  const initialLength = cart.items.length;
  cart.items = cart.items.filter((item) => item.product.toString() !== productId);

  if (cart.items.length === initialLength) {
    throw new ApiError(404, 'Item not in cart');
  }

  await cart.save();
  return populateCart(Cart.findById(cart._id));
};

export const clearCart = async (userId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) return { user: userId, items: [] };
  cart.items = [];
  await cart.save();
  return populateCart(Cart.findById(cart._id));
};
