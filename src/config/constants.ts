/* Constants configuration */

export const APP_NAME = 'EnterpriseSocialApp';
export const API_VERSION = 'v1';
export const JWT_SECRET = process.env.JWT_SECRET || 'default_jwt_secret';
export const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default_encryption_key';
export const SUPPORTED_IMAGE_FORMATS = ['jpg', 'jpeg', 'png', 'gif'];
export const MAX_UPLOAD_SIZE = 10 * 1024 * 1024; // 10 MB
export const DEFAULT_PRIVACY_SETTINGS = { visibility: 'friends' };