export const ENV = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost:5432/enterprisesocialapp';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';
export const OAUTH_CLIENT_ID = process.env.OAUTH_CLIENT_ID || 'your-oauth-client-id';
export const OAUTH_CLIENT_SECRET = process.env.OAUTH_CLIENT_SECRET || 'your-oauth-client-secret';