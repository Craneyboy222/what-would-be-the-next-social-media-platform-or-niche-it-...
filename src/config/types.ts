/* TypeScript types */

export type UserProfile = {
  id: number;
  username: string;
  email: string;
  createdAt: Date;
};

export type Post = {
  id: number;
  userId: number;
  content: string;
  createdAt: Date;
};

export type Comment = {
  id: number;
  postId: number;
  userId: number;
  content: string;
  createdAt: Date;
};