export interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  profile_data: object;
  created_at: Date;
}

export interface Post {
  id: number;
  user_id: number;
  content: string;
  media_url: string;
  privacy_settings: object;
  created_at: Date;
}

export interface Comment {
  id: number;
  post_id: number;
  user_id: number;
  content: string;
  created_at: Date;
}

export interface Message {
  id: number;
  sender_id: number;
  receiver_id: number;
  content: string;
  is_encrypted: boolean;
  created_at: Date;
}

export interface Analytics {
  id: number;
  user_id: number;
  data: object;
  created_at: Date;
}