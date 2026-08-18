export const API_ENDPOINTS = {
  // Auth
  REGISTER: '/auth/register',
  LOGIN_REQUEST: '/auth/login/request',
  VERIFY_PIN: '/auth/verify/pin',
  
  // TOTP
  TOTP_SETUP: '/auth/totp/setup',
  TOTP_VERIFY: '/auth/totp/verify',
  TOTP_LOGIN: '/auth/totp/login',
  TOTP_STATUS: (userId) => `/auth/totp/status/${userId}`,
  
  // QR Auth
  QR_INITIATE: '/auth/qr/initiate',
  QR_VERIFY: '/auth/qr/verify',
  QR_STATUS: (sessionId) => `/auth/qr/status/${sessionId}`,
  
  // User
  USER_PROFILE: (userId) => `/users/${userId}`,
  
  // Health
  HEALTH: '/health',
};