/* Database types */

/**
 * Represents a database user entity.
 */
export interface DbUser {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

/**
 * Represents a database post entity.
 */
export interface DbPost {
  id: number;
  userId: number;
  content: string;
  createdAt: Date;
}

/**
 * Represents a database comment entity.
 */
export interface DbComment {
  id: number;
  postId: number;
  userId: number;
  content: string;
  createdAt: Date;
}

/**
 * Represents a database like entity.
 */
export interface DbLike {
  id: number;
  postId: number;
  userId: number;
  createdAt: Date;
}

/**
 * Represents a database follow entity.
 */
export interface DbFollow {
  id: number;
  followerId: number;
  followeeId: number;
  createdAt: Date;
}

/**
 * Represents a database message entity.
 */
export interface DbMessage {
  id: number;
  senderId: number;
  receiverId: number;
  content: string;
  createdAt: Date;
}

/**
 * Represents a database event entity.
 */
export interface DbEvent {
  id: number;
  userId: number;
  title: string;
  description?: string;
  eventDate: Date;
  createdAt: Date;
}