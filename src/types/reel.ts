export interface Reel {
  id: string;
  title: string;
  description: string;
  duration: number; // in seconds
  thumbnail_url: string;
  video_url: string;
  hls_url?: string;
  status: ReelStatus;
  tags: string[];
  machine_model?: string;
  process_step?: string;
  tooling?: string[];
  author_id: string;
  author_name: string;
  created_at: string;
  updated_at: string;
  transcript?: Transcript;
  metadata: ReelMetadata;
  allocated_customers: string[];
  view_count: number;
  bookmark_count: number;
  quality_score?: number;
}

export type ReelStatus = 'draft' | 'pending_qa' | 'approved' | 'published' | 'archived' | 'flagged';

export interface Transcript {
  id: string;
  reel_id: string;
  content: string;
  segments: TranscriptSegment[];
  language: string;
  confidence: number;
  created_at: string;
  updated_at: string;
}

export interface TranscriptSegment {
  start_time: number;
  end_time: number;
  text: string;
  speaker?: string;
}

export interface ReelMetadata {
  resolution: string;
  codec: string;
  bitrate: number;
  frame_rate: number;
  file_size: number;
  upload_source: string;
  processing_time?: number;
}

export interface CreateReelInput {
  title: string;
  description: string;
  tags: string[];
  machine_model?: string;
  process_step?: string;
  tooling?: string[];
  allocated_customers: string[];
}

export interface UpdateReelInput {
  id: string;
  title?: string;
  description?: string;
  tags?: string[];
  machine_model?: string;
  process_step?: string;
  tooling?: string[];
  allocated_customers?: string[];
  status?: ReelStatus;
}

export interface ReelSearchFilters {
  query?: string;
  tags?: string[];
  machine_models?: string[];
  process_steps?: string[];
  duration_min?: number;
  duration_max?: number;
  created_by?: string[];
  date_from?: string;
  date_to?: string;
  status?: ReelStatus[];
  allocated_customers?: string[];
}

export interface ReelSearchResult {
  reels: Reel[];
  total: number;
  page: number;
  limit: number;
  facets: {
    tags: { name: string; count: number }[];
    machine_models: { name: string; count: number }[];
    process_steps: { name: string; count: number }[];
    authors: { name: string; count: number }[];
  };
}
