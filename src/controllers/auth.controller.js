import * as authService from '../services/auth.service.js';
import config from '../config/index.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const { user, tokens } = await authService.register({ name, email, password });

    // set refresh token in HttpOnly cookie (secure in production)
    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: config.nodeEnv === 'production',
      sameSite: 'Strict',
      maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
    });

    // send access token in response
    res.json({
      user: { id: user._id, name: user.name, email: user.email },
      accessToken: tokens.accessToken
    });
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, tokens } = await authService.login({ email, password });
    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: config.nodeEnv === 'production',
      sameSite: 'Strict',
      maxAge: 1000 * 60 * 60 * 24 * 7
    });
    res.json({
      user: { id: user._id, name: user.name, email: user.email },
      accessToken: tokens.accessToken
    });
  } catch (err) { next(err); }
};

export const refresh = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) return res.status(401).json({ message: 'No refresh token' });
    const { user, tokens } = await authService.refresh(token);
    // rotate refresh token
    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: config.nodeEnv === 'production',
      sameSite: 'Strict',
      maxAge: 1000 * 60 * 60 * 24 * 7
    });
    res.json({ accessToken: tokens.accessToken });
  } catch (err) { next(err); }
};

export const logout = async (req, res, next) => {
  // On logout, clear cookie client-side and server-side logic as needed
  res.clearCookie('refreshToken');
  res.json({ message: 'Logged out' });
};
