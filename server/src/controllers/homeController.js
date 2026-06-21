import { Banner } from '../models/Banner.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';

export const getHomeData = asyncHandler(async (_req, res) => {
  const [banners, categories, featuredProducts, newArrivals, topRated] =
    await Promise.all([
      Banner.find({ isActive: true }).sort({ order: 1 }).limit(5),
      Category.find({ isActive: true }).sort({ name: 1 }).limit(8),
      Product.find({ isActive: true, isFeatured: true })
        .populate('category', 'name slug')
        .sort({ createdAt: -1 })
        .limit(8),
      Product.find({ isActive: true })
        .populate('category', 'name slug')
        .sort({ createdAt: -1 })
        .limit(8),
      Product.find({ isActive: true })
        .populate('category', 'name slug')
        .sort({ rating: -1 })
        .limit(8),
    ]);

  res.json(
    new ApiResponse(200, {
      banners,
      categories,
      featuredProducts,
      newArrivals,
      topRated,
      stats: {
        productCount: await Product.countDocuments({ isActive: true }),
        categoryCount: await Category.countDocuments({ isActive: true }),
      },
    })
  );
});
