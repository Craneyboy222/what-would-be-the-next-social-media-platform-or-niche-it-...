/* Authentication types */

/**
 * Represents the structure for user login.
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Represents the authentication response.
 */
export interface AuthResponse {
  token: string;
  user: User;
}