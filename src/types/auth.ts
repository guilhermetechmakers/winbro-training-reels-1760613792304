export interface AuthResponse {
  user: User;
  token: string;
  refresh_token: string;
  expires_in: number;
}

export interface SignInInput {
  email: string;
  password: string;
  remember_me?: boolean;
}

export interface SignUpInput {
  full_name: string;
  email: string;
  password: string;
  company_name?: string;
  role?: string;
  subscription_plan?: string;
  terms_accepted: boolean;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirm {
  token: string;
  new_password: string;
  confirm_password: string;
}

export interface EmailVerificationRequest {
  email: string;
}

export interface EmailVerificationConfirm {
  token: string;
}

export interface SSOProvider {
  id: string;
  name: string;
  type: 'saml' | 'oauth' | 'oidc';
  enabled: boolean;
  config: Record<string, any>;
}

export interface SSOConfig {
  providers: SSOProvider[];
  default_provider?: string;
  auto_provision: boolean;
  attribute_mapping: Record<string, string>;
}

export interface Session {
  id: string;
  user_id: string;
  device_info: string;
  ip_address: string;
  user_agent: string;
  created_at: string;
  last_accessed_at: string;
  expires_at: string;
  is_active: boolean;
}

export interface TwoFactorSetup {
  secret: string;
  qr_code: string;
  backup_codes: string[];
}

export interface TwoFactorVerify {
  code: string;
  backup_code?: string;
}

export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: string;
  company_id?: string;
  company_name?: string;
  created_at: string;
  updated_at: string;
  last_login?: string;
  is_verified: boolean;
}
