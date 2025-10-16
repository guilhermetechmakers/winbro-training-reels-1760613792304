export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: UserRole;
  company_id?: string;
  company_name?: string;
  created_at: string;
  updated_at: string;
  last_login?: string;
  is_verified: boolean;
  preferences?: UserPreferences;
}

export type UserRole = 'admin' | 'curator' | 'trainer' | 'operator' | 'customer-admin';

export interface UserPreferences {
  language: string;
  theme: 'light' | 'dark' | 'system';
  playback_defaults: {
    autoplay: boolean;
    captions: boolean;
    speed: number;
  };
  notifications: {
    email: boolean;
    in_app: boolean;
    assignments: boolean;
    certificates: boolean;
  };
}

export interface UpdateUserInput {
  id: string;
  full_name?: string;
  avatar_url?: string;
  preferences?: Partial<UserPreferences>;
}

export interface Company {
  id: string;
  name: string;
  domain?: string;
  sso_enabled: boolean;
  seat_count: number;
  seats_used: number;
  created_at: string;
  updated_at: string;
}
