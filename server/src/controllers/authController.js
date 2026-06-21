import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as authService from '../services/authService.js';
import {
  setRefreshTokenCookie,
  clearRefreshTokenCookie,
  REFRESH_COOKIE_NAME,
} from '../services/tokenService.js';

export const register = asyncHandler(async (req, res) => {
  const result = await authService.registerUser(req.body, req);
  setRefreshTokenCookie(res, result.refreshToken);

  res.status(201).json(
    new ApiResponse(201, {
      user: result.user,
      accessToken: result.accessToken,
    }, 'Registration successful')
  );
});

export const login = asyncHandler(async (req, res) => {
  const result = await authService.loginUser(req.body, req);
  setRefreshTokenCookie(res, result.refreshToken);

  res.json(
    new ApiResponse(200, {
      user: result.user,
      accessToken: result.accessToken,
    }, 'Login successful')
  );
});

export const refresh = asyncHandler(async (req, res) => {
  const rawToken = req.cookies[REFRESH_COOKIE_NAME];
  const result = await authService.refreshAccessToken(rawToken, req);
  setRefreshTokenCookie(res, result.refreshToken);

  res.json(
    new ApiResponse(200, {
      user: result.user,
      accessToken: result.accessToken,
    }, 'Token refreshed')
  );
});

export const logout = asyncHandler(async (req, res) => {
  const rawToken = req.cookies[REFRESH_COOKIE_NAME];
  await authService.logoutUser(rawToken);
  clearRefreshTokenCookie(res);

  res.json(new ApiResponse(200, null, 'Logged out successfully'));
});

export const logoutAll = asyncHandler(async (req, res) => {
  await authService.logoutAllDevices(req.user.id);
  clearRefreshTokenCookie(res);

  res.json(new ApiResponse(200, null, 'Logged out from all devices'));
});

export const getProfile = asyncHandler(async (req, res) => {
  const user = await authService.getUserProfile(req.user.id);
  res.json(new ApiResponse(200, user));
});
