export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  details?: Record<string, any>;
}

export interface SearchResponse<T> {
  results: T[];
  total: number;
  page: number;
  limit: number;
  facets?: Record<string, { name: string; count: number }[]>;
  suggestions?: string[];
}

export interface UploadProgress {
  file_id: string;
  filename: string;
  progress: number; // 0-100
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  error?: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: 'assignment' | 'certificate' | 'course_update' | 'system' | 'content_approved';
  title: string;
  message: string;
  data?: Record<string, any>;
  read: boolean;
  created_at: string;
  action_url?: string;
}

export interface DashboardStats {
  total_courses: number;
  assigned_courses: number;
  completed_courses: number;
  reels_watched_today: number;
  certificates_earned: number;
  progress_percentage: number;
  recent_activity: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  type: 'course_started' | 'course_completed' | 'reel_watched' | 'certificate_earned' | 'quiz_passed';
  title: string;
  description: string;
  timestamp: string;
  data?: Record<string, any>;
}

export interface AdminStats {
  total_users: number;
  active_users: number;
  total_reels: number;
  pending_qa: number;
  total_courses: number;
  published_courses: number;
  total_play_time: number;
  storage_used: number;
  system_health: SystemHealth;
}

export interface SystemHealth {
  status: 'healthy' | 'degraded' | 'down';
  cdn_status: 'up' | 'down';
  transcoding_queue: number;
  storage_usage: number;
  last_backup: string;
  uptime: number;
}
