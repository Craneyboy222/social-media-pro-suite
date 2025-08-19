export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  profileData: any;
  createdAt: Date;
}

export interface Post {
  id: number;
  userId: number;
  content: string;
  mediaUrl: string;
  privacySettings: any;
  createdAt: Date;
}

export interface Comment {
  id: number;
  postId: number;
  userId: number;
  content: string;
  createdAt: Date;
}

export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  content: string;
  isEncrypted: boolean;
  createdAt: Date;
}

export interface Analytics {
  id: number;
  userId: number;
  data: any;
  createdAt: Date;
}
