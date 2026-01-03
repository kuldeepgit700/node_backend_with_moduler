import User from '../models/user.model.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt.util.js';
import { BadRequestError, UnauthorizedError } from '../errors/app-error.js';

const createTokens = (user) => {
  const payload = { sub: user._id.toString(), email: user.email };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload)
  };
};

export const register = async ({ name, email, password }) => {
  const existing = await User.findOne({ email });
  if (existing) throw new BadRequestError('Email already taken');
  const user = await User.create({ name, email, password });
  const tokens = createTokens(user);
  return { user, tokens };
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new UnauthorizedError('Invalid credentials');
  const ok = await user.verifyPassword(password);
  if (!ok) throw new UnauthorizedError('Invalid credentials');
  const tokens = createTokens(user);
  return { user, tokens };
};

export const refresh = async (refreshToken) => {
  try {
    const payload = verifyRefreshToken(refreshToken);
    const user = await User.findById(payload.sub);
    if (!user) throw new UnauthorizedError('User not found');
    const tokens = createTokens(user);
    return { user, tokens };
  } catch (err) {
    throw new UnauthorizedError('Invalid refresh token');
  }
};
