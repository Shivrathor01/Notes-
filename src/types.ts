export interface Note {
  id: int;
  user_id: int;
  title: string;
  content: string;
  created_at: string;
  updated_at: string | null;
}

export interface User {
  id: int;
  email: string;
  subscription_tier: string;
}
