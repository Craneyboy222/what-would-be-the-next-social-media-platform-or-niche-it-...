/* Constants */

export const MAX_UPLOAD_SIZE = 10 * 1024 * 1024; // 10 MB
export const SUPPORTED_IMAGE_FORMATS = ['jpeg', 'png'];
export const SUPPORTED_VIDEO_FORMATS = ['mp4', 'avi'];
export const JWT_SECRET = process.env.JWT_SECRET || 'your-jwt-secret';
export const OAUTH_PROVIDERS = ['google', 'facebook', 'twitter'];
