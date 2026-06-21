import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { Banner } from '../models/Banner.js';
import { ROLES } from '../constants/roles.js';

dotenv.config();

const categories = [
  { name: 'Electronics', slug: 'electronics', description: 'Gadgets and devices' },
  { name: 'Fashion', slug: 'fashion', description: 'Clothing and accessories' },
  { name: 'Home & Living', slug: 'home-living', description: 'Furniture and decor' },
  { name: 'Sports', slug: 'sports', description: 'Fitness and outdoor gear' },
];

const productTemplates = [
  { name: 'Wireless Headphones', slug: 'wireless-headphones', price: 2999, compareAtPrice: 3999, category: 'electronics', featured: true, rating: 4.5 },
  { name: 'Smart Watch Pro', slug: 'smart-watch-pro', price: 4999, compareAtPrice: 6499, category: 'electronics', featured: true, rating: 4.7 },
  { name: 'Bluetooth Speaker', slug: 'bluetooth-speaker', price: 1499, category: 'electronics', rating: 4.2 },
  { name: 'USB-C Hub', slug: 'usb-c-hub', price: 899, category: 'electronics', rating: 4.0 },
  { name: 'Classic Denim Jacket', slug: 'classic-denim-jacket', price: 2499, compareAtPrice: 3299, category: 'fashion', featured: true, rating: 4.6 },
  { name: 'Running Sneakers', slug: 'running-sneakers', price: 3499, category: 'fashion', rating: 4.4 },
  { name: 'Leather Wallet', slug: 'leather-wallet', price: 799, category: 'fashion', rating: 4.1 },
  { name: 'Ceramic Vase Set', slug: 'ceramic-vase-set', price: 1299, category: 'home-living', featured: true, rating: 4.3 },
  { name: 'LED Desk Lamp', slug: 'led-desk-lamp', price: 999, category: 'home-living', rating: 4.5 },
  { name: 'Yoga Mat Premium', slug: 'yoga-mat-premium', price: 1199, category: 'sports', rating: 4.8 },
  { name: 'Resistance Bands', slug: 'resistance-bands', price: 599, category: 'sports', rating: 4.2 },
  { name: 'Camping Backpack', slug: 'camping-backpack', price: 2799, compareAtPrice: 3499, category: 'sports', featured: true, rating: 4.6 },
];

const bannerTemplates = [
  {
    title: 'Summer Sale',
    subtitle: 'Up to 40% off on electronics',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200',
    categorySlug: 'electronics',
    ctaText: 'Shop Electronics',
    order: 1,
  },
  {
    title: 'New Arrivals',
    subtitle: 'Discover the latest fashion trends',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
    categorySlug: 'fashion',
    ctaText: 'Explore Fashion',
    order: 2,
  },
  {
    title: 'Home Essentials',
    subtitle: 'Transform your living space',
    image: 'https://images.unsplash.com/photo-1616046229475-2765bb4c0f42?w=1200',
    categorySlug: 'home-living',
    ctaText: 'Shop Home',
    order: 3,
  },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Product.deleteMany({}),
    Banner.deleteMany({}),
  ]);

  await User.create({
    name: 'Admin User',
    email: 'admin@shop.com',
    password: 'admin123',
    role: ROLES.ADMIN,
  });

  await User.create({
    name: 'Demo User',
    email: 'user@shop.com',
    password: 'user123',
  });

  const createdCategories = await Category.insertMany(categories);
  const categoryMap = Object.fromEntries(
    createdCategories.map((c) => [c.slug, c._id])
  );

  const products = productTemplates.map((p) => ({
    name: p.name,
    slug: p.slug,
    description: `High-quality ${p.name.toLowerCase()} for everyday use. Built with premium materials and designed for durability.`,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    images: [`https://picsum.photos/seed/${p.slug}/600/600`],
    category: categoryMap[p.category],
    stock: Math.floor(Math.random() * 50) + 10,
    rating: p.rating,
    numReviews: Math.floor(Math.random() * 200) + 10,
    isFeatured: p.featured || false,
    tags: [p.category, 'popular'],
  }));

  await Product.insertMany(products);

  const banners = bannerTemplates.map((b) => ({
    title: b.title,
    subtitle: b.subtitle,
    image: b.image,
    link: `/products?category=${categoryMap[b.categorySlug]}`,
    ctaText: b.ctaText,
    order: b.order,
  }));
  await Banner.insertMany(banners);

  console.log('Seed completed!');
  console.log('Demo accounts:');
  console.log('  Admin: admin@shop.com / admin123');
  console.log('  User:  user@shop.com / user123');

  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
