import crypto from 'crypto';
import { Cart } from '../models/Cart.js';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import { ApiError } from '../utils/ApiError.js';
import { clearCart } from './cartService.js';

const generateOrderNumber = () =>
  `ORD-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

const SHIPPING_PRICE = 49;
const TAX_RATE = 0.18;

export const createOrder = async (userId, { shippingAddress, paymentMethod = 'cod' }) => {
  const cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart || cart.items.length === 0) {
    throw new ApiError(400, 'Cart is empty');
  }

  for (const item of cart.items) {
    const product = item.product;
    if (!product || !product.isActive) {
      throw new ApiError(400, `Product ${product?.name || 'unknown'} is unavailable`);
    }
    if (product.stock < item.quantity) {
      throw new ApiError(400, `Insufficient stock for ${product.name}`);
    }
  }

  const itemsPrice = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const taxPrice = Math.round(itemsPrice * TAX_RATE * 100) / 100;
  const totalPrice = itemsPrice + SHIPPING_PRICE + taxPrice;

  const orderItems = cart.items.map((item) => ({
    product: item.product._id,
    name: item.product.name,
    image: item.product.images?.[0],
    quantity: item.quantity,
    price: item.price,
  }));

  const order = await Order.create({
    user: userId,
    orderNumber: generateOrderNumber(),
    items: orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice: SHIPPING_PRICE,
    taxPrice,
    totalPrice,
    paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
    status: 'processing',
  });

  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.product._id, {
      $inc: { stock: -item.quantity },
    });
  }

  await clearCart(userId);

  return Order.findById(order._id).populate('items.product', 'name slug images');
};

export const getUserOrders = async (userId, { page = 1, limit = 10 } = {}) => {
  const skip = (page - 1) * limit;
  const [orders, total] = await Promise.all([
    Order.find({ user: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('items.product', 'name slug images'),
    Order.countDocuments({ user: userId }),
  ]);

  return {
    orders,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  };
};

export const getOrderById = async (userId, orderId, isAdmin = false) => {
  const query = isAdmin ? { _id: orderId } : { _id: orderId, user: userId };
  const order = await Order.findOne(query).populate('items.product', 'name slug images');
  if (!order) throw new ApiError(404, 'Order not found');
  return order;
};

export const updateOrderStatus = async (orderId, status) => {
  const order = await Order.findById(orderId);
  if (!order) throw new ApiError(404, 'Order not found');

  order.status = status;
  if (status === 'delivered') order.deliveredAt = new Date();
  if (status === 'cancelled') order.cancelledAt = new Date();

  await order.save();
  return order;
};
