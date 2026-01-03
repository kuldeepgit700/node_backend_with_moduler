import jwt from 'jsonwebtoken';
import config from '../config/index.js';

export const signAccessToken = (payload) => {
  return jwt.sign(payload, config.accessTokenSecret, { expiresIn: config.accessTokenExpires });
};

export const signRefreshToken = (payload) => {
  return jwt.sign(payload, config.refreshTokenSecret, { expiresIn: config.refreshTokenExpires });
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, config.accessTokenSecret);
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, config.refreshTokenSecret);
};
