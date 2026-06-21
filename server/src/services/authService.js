import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import {
  createRefreshToken,
  generateAccessToken,
  revokeAllUserRefreshTokens,
  revokeRefreshToken,
  rotateRefreshToken,
} from './tokenService.js';

export const registerUser = async ({ name, email, password }, req) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, 'Email already registered');
  }

  const user = await User.create({ name, email, password });
  const accessToken = generateAccessToken(user._id, user.role);
  const refreshToken = await createRefreshToken(user._id, req);

  return {
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
    accessToken,
    refreshToken,
  };
};

export const loginUser = async ({ email, password }, req) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !user.isActive) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const accessToken = generateAccessToken(user._id, user.role);
  const refreshToken = await createRefreshToken(user._id, req);

  return {
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
    accessToken,
    refreshToken,
  };
};

export const refreshAccessToken = async (rawRefreshToken, req) => {
  const { userId, refreshToken } = await rotateRefreshToken(rawRefreshToken, req);
  const user = await User.findById(userId);

  if (!user || !user.isActive) {
    throw new ApiError(401, 'User not found or inactive');
  }

  const accessToken = generateAccessToken(user._id, user.role);

  return {
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
    accessToken,
    refreshToken,
  };
};

export const logoutUser = async (rawRefreshToken) => {
  await revokeRefreshToken(rawRefreshToken);
};

export const logoutAllDevices = async (userId) => {
  await revokeAllUserRefreshTokens(userId);
};

export const getUserProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, 'User not found');
  return { id: user._id, name: user.name, email: user.email, role: user.role };
};
