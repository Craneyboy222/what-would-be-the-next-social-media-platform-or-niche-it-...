/* Common types */

/**
 * Represents an entity with a unique identifier.
 */
export interface Identifiable {
  id: number;
}

/**
 * Represents a timestamped entity.
 */
export interface Timestamped {
  createdAt: Date;
}

/**
 * Represents pagination options.
 */
export interface PaginationOptions {
  page: number;
  pageSize: number;
}