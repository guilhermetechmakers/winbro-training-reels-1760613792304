export interface UploadState {
  file: File | null;
  progress: number;
  status: 'idle' | 'uploading' | 'processing' | 'complete' | 'error' | 'cancelled';
  error?: string;
  uploadId?: string;
  reelId?: string;
}

export interface VideoFileValidation {
  isValid: boolean;
  errors: string[];
  duration?: number;
  size?: number;
}

export interface UploadProgressProps {
  fileName: string;
  progress: number;
  status: 'uploading' | 'processing' | 'complete' | 'error' | 'cancelled';
  onCancel?: () => void;
  error?: string;
  uploadId?: string;
}

export interface VideoUploadDropzoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
  maxSize?: number; // in MB
  maxDuration?: number; // in seconds
  acceptedFormats?: string[];
}

export interface VideoMetadataFormData {
  title: string;
  description?: string;
  tags: string[];
  machineModel?: string;
  processStep?: string;
  tooling?: string[];
}

export interface UploadChunk {
  data: Blob;
  index: number;
  size: number;
}

export interface UploadConfig {
  chunkSize: number; // in bytes
  maxRetries: number;
  retryDelay: number; // in ms
  maxConcurrentChunks: number;
}