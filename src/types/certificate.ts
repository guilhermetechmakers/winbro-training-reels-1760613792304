export interface Certificate {
  id: string;
  user_id: string;
  course_id: string;
  course_title: string;
  user_name: string;
  user_email: string;
  issued_at: string;
  expires_at?: string;
  score?: number;
  verification_url: string;
  pdf_url: string;
  thumbnail_url: string;
  status: CertificateStatus;
  revoked_at?: string;
  revoked_reason?: string;
  revoked_by?: string;
  created_at: string;
  updated_at: string;
}

export type CertificateStatus = 'active' | 'revoked' | 'expired';

export interface CertificateTemplate {
  id: string;
  name: string;
  description?: string;
  template_html: string;
  background_image?: string;
  logo?: string;
  fields: CertificateField[];
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface CertificateField {
  name: string;
  type: 'text' | 'date' | 'score' | 'course_name' | 'student_name' | 'company_name';
  position: { x: number; y: number };
  font_size: number;
  font_family: string;
  color: string;
  alignment: 'left' | 'center' | 'right';
}

export interface CreateCertificateTemplateInput {
  name: string;
  description?: string;
  template_html: string;
  background_image?: string;
  logo?: string;
  fields: Omit<CertificateField, 'name'>[];
}

export interface UpdateCertificateTemplateInput {
  id: string;
  name?: string;
  description?: string;
  template_html?: string;
  background_image?: string;
  logo?: string;
  fields?: CertificateField[];
}

export interface CertificateVerification {
  certificate_id: string;
  is_valid: boolean;
  user_name: string;
  course_title: string;
  issued_at: string;
  expires_at?: string;
  score?: number;
  status: CertificateStatus;
}
