export const APP_NAME = import.meta.env.VITE_APP_NAME || 'MFA Authentication System';
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0';

export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
};

export const AUTH_METHODS = {
  SMS: 'sms',
  TOTP: 'totp',
  QR: 'qr',
};

export const PIN = {
  LENGTH: 6,
  MAX_ATTEMPTS: 3,
  EXPIRY_SECONDS: 300,
};