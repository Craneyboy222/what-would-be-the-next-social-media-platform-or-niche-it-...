export type User = {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  created_at: Date;
};

export type Post = {
  id: number;
  user_id: number;
  content: string;
  created_at: Date;
};

export type Comment = {
  id: number;
  post_id: number;
  user_id: number;
  content: string;
  created_at: Date;
};