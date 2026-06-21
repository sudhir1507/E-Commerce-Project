import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { env } from '../config/env.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { ApiError } from '../utils/ApiError.js';

const REFRESH_COOKIE_NAME = 'refreshToken';

export const generateAccessToken = (userId, role) =>
  jwt.sign({ sub: userId, role }, env.jwt.accessSecret, {
    expiresIn: env.jwt.accessExpiresIn,
  });

export const generateRefreshTokenValue = () => crypto.randomBytes(64).toString('hex');

export const hashToken = (token) =>
  crypto.createHash('sha256').update(token).digest('hex');

export const getRefreshCookieOptions = () => ({
  httpOnly: true,
  secure: env.nodeEnv === 'production',
  sameSite: env.nodeEnv === 'production' ? 'strict' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/api/auth',
});

export const setRefreshTokenCookie = (res, token) => {
  res.cookie(REFRESH_COOKIE_NAME, token, getRefreshCookieOptions());
};

export const clearRefreshTokenCookie = (res) => {
  res.clearCookie(REFRESH_COOKIE_NAME, getRefreshCookieOptions());
};

export const createRefreshToken = async (userId, req) => {
  const token = generateRefreshTokenValue();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await RefreshToken.create({
    user: userId,
    token: hashToken(token),
    expiresAt,
    userAgent: req.headers['user-agent'],
    ipAddress: req.ip,
  });

  return token;
};

export const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, env.jwt.accessSecret);
  } catch {
    throw new ApiError(401, 'Invalid or expired access token');
  }
};

export const rotateRefreshToken = async (rawToken, req) => {
  const hashed = hashToken(rawToken);
  const stored = await RefreshToken.findOne({ token: hashed, isRevoked: false });

  if (!stored || stored.expiresAt < new Date()) {
    throw new ApiError(401, 'Invalid or expired refresh token');
  }

  stored.isRevoked = true;
  await stored.save();

  const newToken = await createRefreshToken(stored.user, req);
  return { userId: stored.user, refreshToken: newToken };
};

export const revokeRefreshToken = async (rawToken) => {
  if (!rawToken) return;
  const hashed = hashToken(rawToken);
  await RefreshToken.updateOne({ token: hashed }, { isRevoked: true });
};

export const revokeAllUserRefreshTokens = async (userId) => {
  await RefreshToken.updateMany({ user: userId, isRevoked: false }, { isRevoked: true });
};

export { REFRESH_COOKIE_NAME };
