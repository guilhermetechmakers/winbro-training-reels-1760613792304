import { useState, useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { uploadApi } from '@/api/upload';
import type { VideoMetadata } from '@/api/upload';
import { useToast } from '@/hooks/use-toast';
import type { UploadState } from '@/types/upload';

const CHUNK_SIZE = 1024 * 1024; // 1MB chunks
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

export function useVideoUpload() {
  const [uploadState, setUploadState] = useState<UploadState>({
    file: null,
    progress: 0,
    status: 'idle'
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async ({ file, metadata }: { file: File; metadata: VideoMetadata }) => {
      setUploadState(prev => ({ ...prev, status: 'uploading', progress: 0 }));

      try {
        // Step 1: Initialize upload
        const initResponse = await uploadApi.initiateUpload(file);
        setUploadState(prev => ({ ...prev, uploadId: initResponse.uploadId }));

        // Step 2: Upload file in chunks
        const chunks = createChunks(file, CHUNK_SIZE);
        let uploadedChunks = 0;

        for (let i = 0; i < chunks.length; i++) {
          const chunk = chunks[i];
          let retries = 0;
          let success = false;

          while (retries < MAX_RETRIES && !success) {
            try {
              await uploadApi.uploadChunk(
                initResponse.uploadId,
                chunk,
                i,
                (progress) => {
                  const totalProgress = Math.round(((uploadedChunks + progress / 100) / chunks.length) * 100);
                  setUploadState(prev => ({ ...prev, progress: totalProgress }));
                }
              );
              success = true;
              uploadedChunks++;
            } catch (error) {
              retries++;
              if (retries >= MAX_RETRIES) {
                throw new Error(`Failed to upload chunk ${i} after ${MAX_RETRIES} retries`);
              }
              await new Promise(resolve => setTimeout(resolve, RETRY_DELAY * retries));
            }
          }
        }

        // Step 3: Complete upload with metadata
        setUploadState(prev => ({ ...prev, status: 'processing', progress: 100 }));
        const completeResponse = await uploadApi.completeUpload(initResponse.uploadId, metadata);
        
        setUploadState(prev => ({ 
          ...prev, 
          status: 'complete', 
          progress: 100, 
          reelId: completeResponse.reelId 
        }));

        return completeResponse;
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Upload failed';
        setUploadState(prev => ({ 
          ...prev, 
          status: 'error', 
          error: errorMessage 
        }));
        throw error;
      }
    },
    onSuccess: () => {
      toast({
        title: "Upload Successful",
        description: "Your video has been uploaded and is being processed.",
      });
      
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ['reels'] });
      queryClient.invalidateQueries({ queryKey: ['user-uploads'] });
    },
    onError: (error) => {
      const errorMessage = error instanceof Error ? error.message : 'Upload failed';
      toast({
        title: "Upload Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  });

  const cancelUpload = useCallback(async () => {
    if (uploadState.uploadId) {
      try {
        await uploadApi.cancelUpload(uploadState.uploadId);
        setUploadState(prev => ({ ...prev, status: 'cancelled' }));
        toast({
          title: "Upload Cancelled",
          description: "The upload has been cancelled.",
        });
      } catch (error) {
        console.error('Failed to cancel upload:', error);
        toast({
          title: "Cancel Failed",
          description: "Could not cancel the upload. Please try again.",
          variant: "destructive",
        });
      }
    }
  }, [uploadState.uploadId, toast]);

  const resetUpload = useCallback(() => {
    setUploadState({
      file: null,
      progress: 0,
      status: 'idle'
    });
  }, []);

  const startUpload = useCallback((file: File, metadata: VideoMetadata) => {
    setUploadState(prev => ({ ...prev, file }));
    uploadMutation.mutate({ file, metadata });
  }, [uploadMutation]);

  return {
    uploadState,
    startUpload,
    cancelUpload,
    resetUpload,
    isUploading: uploadMutation.isPending,
    isError: uploadMutation.isError,
    error: uploadMutation.error
  };
}

// Helper function to create file chunks
function createChunks(file: File, chunkSize: number): Blob[] {
  const chunks: Blob[] = [];
  let start = 0;

  while (start < file.size) {
    const end = Math.min(start + chunkSize, file.size);
    chunks.push(file.slice(start, end));
    start = end;
  }

  return chunks;
}