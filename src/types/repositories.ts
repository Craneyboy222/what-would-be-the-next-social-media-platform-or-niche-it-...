import { User, Post, Comment } from './models';

export type UserRepository = {
  findById: (id: number) => Promise<User | null>;
  create: (user: User) => Promise<void>;
  update: (id: number, user: Partial<User>) => Promise<void>;
  delete: (id: number) => Promise<void>;
};

export type PostRepository = {
  findById: (id: number) => Promise<Post | null>;
  create: (post: Post) => Promise<void>;
  update: (id: number, post: Partial<Post>) => Promise<void>;
  delete: (id: number) => Promise<void>;
};

export type CommentRepository = {
  findById: (id: number) => Promise<Comment | null>;
  create: (comment: Comment) => Promise<void>;
  update: (id: number, comment: Partial<Comment>) => Promise<void>;
  delete: (id: number) => Promise<void>;
};