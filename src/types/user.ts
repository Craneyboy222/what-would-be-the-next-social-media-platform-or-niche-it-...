/* User types */

/**
 * Represents a user profile in the application.
 */
export interface User {
  id: number;
  username: string;
  email: string;
  createdAt: Date;
}

/**
 * Represents the structure for creating a new user.
 */
export interface NewUser {
  username: string;
  email: string;
  password: string;
}

/**
 * Represents the structure for updating an existing user.
 */
export interface UpdateUser {
  username?: string;
  email?: string;
  password?: string;
}