import { api } from './client';

export interface UploadResponse {
  uploadId: string;
  uploadUrl: string;
  reelId: string;
}

export interface VideoMetadata {
  title: string;
  description?: string;
  tags: string[];
  machineModel?: string;
  processStep?: string;
  tooling?: string[];
}

export interface UploadStatus {
  uploadId: string;
  status: 'initiated' | 'uploading' | 'processing' | 'complete' | 'error' | 'cancelled';
  progress: number;
  error?: string;
  reelId?: string;
  chunksUploaded: number;
  totalChunks: number;
}

export interface ChunkUploadResponse {
  success: boolean;
  chunkIndex: number;
  uploadId: string;
}

export const uploadApi = {
  // Initialize chunked upload
  initiateUpload: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('fileName', file.name);
    formData.append('fileSize', file.size.toString());
    formData.append('mimeType', file.type);
    
    return api.post<UploadResponse>('/api/upload/initiate', formData);
  },

  // Upload file chunks with progress tracking
  uploadChunk: async (
    uploadId: string,
    chunk: Blob,
    chunkIndex: number,
    onProgress?: (progress: number) => void
  ): Promise<ChunkUploadResponse> => {
    const formData = new FormData();
    formData.append('uploadId', uploadId);
    formData.append('chunk', chunk);
    formData.append('chunkIndex', chunkIndex.toString());
    
    try {
      const response = await api.post<ChunkUploadResponse>('/api/upload/chunk', formData);
      
      // Calculate progress based on chunk index
      if (onProgress) {
        const progress = Math.round(((chunkIndex + 1) / 100) * 100); // Assuming 100 chunks max
        onProgress(progress);
      }
      
      return response;
    } catch (error) {
      console.error('Chunk upload failed:', error);
      throw error;
    }
  },

  // Complete upload and add metadata
  completeUpload: async (uploadId: string, metadata: VideoMetadata): Promise<{ success: boolean; reelId: string }> => {
    return api.post(`/api/upload/complete`, {
      uploadId,
      metadata
    });
  },

  // Cancel upload
  cancelUpload: async (uploadId: string): Promise<{ success: boolean }> => {
    return api.post(`/api/upload/cancel`, { uploadId });
  },

  // Get upload status
  getUploadStatus: async (uploadId: string): Promise<UploadStatus> => {
    return api.get(`/api/upload/status/${uploadId}`);
  },

  // Get user's uploads
  getUserUploads: async (): Promise<UploadStatus[]> => {
    return api.get('/api/upload/user-uploads');
  }
};

export default uploadApi;