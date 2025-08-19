import { User, Post, Comment, Message, Analytics } from './models';

export interface UserRepository {
  findById: (id: number) => Promise<User | null>;
  create: (user: Partial<User>) => Promise<User>;
  update: (id: number, user: Partial<User>) => Promise<void>;
  delete: (id: number) => Promise<void>;
}

export interface PostRepository {
  findAll: (filters?: any) => Promise<Post[]>;
  findById: (id: number) => Promise<Post | null>;
  create: (post: Partial<Post>) => Promise<Post>;
  update: (id: number, post: Partial<Post>) => Promise<void>;
  delete: (id: number) => Promise<void>;
}

export interface MessageRepository {
  findByUserId: (userId: number) => Promise<Message[]>;
  create: (message: Partial<Message>) => Promise<Message>;
}

export interface AnalyticsRepository {
  findByUserId: (userId: number) => Promise<Analytics | null>;
  create: (analytics: Partial<Analytics>) => Promise<Analytics>;
}
