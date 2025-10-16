export interface Course {
  id: string;
  title: string;
  description: string;
  status: CourseStatus;
  modules: CourseModule[];
  quiz?: Quiz;
  completion_rules: CompletionRules;
  assigned_customers: string[];
  assigned_groups: string[];
  author_id: string;
  author_name: string;
  created_at: string;
  updated_at: string;
  published_at?: string;
  expires_at?: string;
  certificate_template?: CertificateTemplate;
  enrollment_count: number;
  completion_count: number;
  average_score?: number;
}

export type CourseStatus = 'draft' | 'published' | 'archived';

export interface CourseModule {
  id: string;
  title: string;
  description?: string;
  order: number;
  items: CourseItem[];
  prerequisites?: string[]; // module IDs
}

export interface CourseItem {
  id: string;
  type: 'reel' | 'quiz' | 'text';
  content_id: string; // reel ID or quiz ID
  title: string;
  description?: string;
  order: number;
  duration?: number; // for reels
  is_required: boolean;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  questions: QuizQuestion[];
  passing_score: number; // percentage
  time_limit?: number; // in minutes
  attempts_allowed?: number;
  show_correct_answers: boolean;
  randomize_questions: boolean;
  created_at: string;
  updated_at: string;
}

export interface QuizQuestion {
  id: string;
  type: 'multiple_choice' | 'true_false' | 'short_answer';
  question: string;
  options?: string[]; // for multiple choice
  correct_answer: string | string[];
  explanation?: string;
  points: number;
  reel_timestamp?: number; // link to specific reel time
  order: number;
}

export interface CompletionRules {
  require_all_reels: boolean;
  require_quiz_pass: boolean;
  minimum_watch_percentage: number; // 0-100
  minimum_quiz_score: number; // 0-100
  allow_skip: boolean;
}

export interface CertificateTemplate {
  id: string;
  name: string;
  template_html: string;
  background_image?: string;
  logo?: string;
  fields: CertificateField[];
  created_at: string;
  updated_at: string;
}

export interface CertificateField {
  name: string;
  type: 'text' | 'date' | 'score' | 'course_name' | 'student_name';
  position: { x: number; y: number };
  font_size: number;
  font_family: string;
  color: string;
}

export interface CreateCourseInput {
  title: string;
  description: string;
  modules: Omit<CourseModule, 'id'>[];
  quiz?: Omit<Quiz, 'id' | 'created_at' | 'updated_at'>;
  completion_rules: CompletionRules;
  assigned_customers: string[];
  assigned_groups: string[];
  expires_at?: string;
}

export interface UpdateCourseInput {
  id: string;
  title?: string;
  description?: string;
  modules?: CourseModule[];
  quiz?: Quiz;
  completion_rules?: CompletionRules;
  assigned_customers?: string[];
  assigned_groups?: string[];
  status?: CourseStatus;
  expires_at?: string;
}

export interface CourseProgress {
  id: string;
  user_id: string;
  course_id: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'failed';
  progress_percentage: number;
  current_module_id?: string;
  current_item_id?: string;
  started_at?: string;
  completed_at?: string;
  last_accessed_at: string;
  quiz_attempts: QuizAttempt[];
  certificate_id?: string;
}

export interface QuizAttempt {
  id: string;
  user_id: string;
  quiz_id: string;
  answers: QuizAnswer[];
  score: number;
  passed: boolean;
  started_at: string;
  completed_at: string;
  time_spent: number; // in seconds
}

export interface QuizAnswer {
  question_id: string;
  answer: string | string[];
  is_correct: boolean;
  points_earned: number;
}
