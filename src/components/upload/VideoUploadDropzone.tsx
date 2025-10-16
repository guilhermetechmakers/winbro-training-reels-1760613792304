import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { cn } from '@/lib/utils';
import { Upload, Video, AlertCircle, Clock, FileVideo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { VideoUploadDropzoneProps, VideoFileValidation } from '@/types/upload';

export function VideoUploadDropzone({
  onFileSelect,
  disabled = false,
  maxSize = 100, // 100MB default
  maxDuration = 30, // 30 seconds default
  acceptedFormats = ['video/mp4', 'video/mov', 'video/avi', 'video/quicktime']
}: VideoUploadDropzoneProps) {
  const [validation, setValidation] = useState<VideoFileValidation>({
    isValid: true,
    errors: []
  });

  const validateVideoFile = useCallback(async (file: File): Promise<VideoFileValidation> => {
    const errors: string[] = [];
    
    // Check file size
    const maxSizeBytes = maxSize * 1024 * 1024; // Convert MB to bytes
    if (file.size > maxSizeBytes) {
      errors.push(`File size must be less than ${maxSize}MB`);
    }
    
    // Check file type
    if (!acceptedFormats.includes(file.type)) {
      errors.push(`File type must be one of: ${acceptedFormats.join(', ')}`);
    }
    
    // Check duration (basic check - in a real app, you'd use a video library)
    // For now, we'll assume the file is valid if it passes size and type checks
    const duration = await getVideoDuration(file);
    if (duration && duration > maxDuration) {
      errors.push(`Video duration must be less than ${maxDuration} seconds`);
    }
    
    return {
      isValid: errors.length === 0,
      errors,
      duration,
      size: file.size
    };
  }, [maxSize, maxDuration, acceptedFormats]);

  const getVideoDuration = (file: File): Promise<number | undefined> => {
    return new Promise((resolve) => {
      const video = document.createElement('video');
      video.preload = 'metadata';
      
      video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);
        resolve(video.duration);
      };
      
      video.onerror = () => {
        window.URL.revokeObjectURL(video.src);
        resolve(undefined);
      };
      
      video.src = URL.createObjectURL(file);
    });
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    
    const file = acceptedFiles[0];
    const validationResult = await validateVideoFile(file);
    
    setValidation(validationResult);
    
    if (validationResult.isValid) {
      onFileSelect(file);
    }
  }, [onFileSelect, validateVideoFile]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'video/*': acceptedFormats
    },
    maxFiles: 1,
    disabled
  });

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full">
      <Card 
        {...getRootProps()} 
        className={cn(
          "cursor-pointer transition-all duration-200 border-2 border-dashed",
          isDragActive && !isDragReject && "border-primary bg-primary/5",
          isDragReject && "border-destructive bg-destructive/5",
          disabled && "opacity-50 cursor-not-allowed",
          validation.isValid ? "border-muted-foreground/25 hover:border-primary/50" : "border-destructive"
        )}
      >
        <CardContent className="p-8">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className={cn(
              "p-4 rounded-full transition-colors",
              isDragActive && !isDragReject && "bg-primary/10",
              isDragReject && "bg-destructive/10",
              validation.isValid ? "bg-muted" : "bg-destructive/10"
            )}>
              {isDragReject ? (
                <AlertCircle className="h-8 w-8 text-destructive" />
              ) : (
                <Upload className="h-8 w-8 text-muted-foreground" />
              )}
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                {isDragActive 
                  ? (isDragReject ? "Invalid file type" : "Drop your video here")
                  : "Upload a training reel"
                }
              </h3>
              <p className="text-sm text-muted-foreground">
                Drag and drop your video file here, or click to browse
              </p>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              <Badge variant="secondary" className="text-xs">
                <Video className="h-3 w-3 mr-1" />
                MP4, MOV, AVI
              </Badge>
              <Badge variant="secondary" className="text-xs">
                <Clock className="h-3 w-3 mr-1" />
                Max {maxDuration}s
              </Badge>
              <Badge variant="secondary" className="text-xs">
                <FileVideo className="h-3 w-3 mr-1" />
                Max {maxSize}MB
              </Badge>
            </div>

            <Button 
              type="button" 
              variant="outline" 
              disabled={disabled}
              className="mt-4"
            >
              Choose File
            </Button>
          </div>
        </CardContent>
      </Card>

      <input {...getInputProps()} />

      {!validation.isValid && validation.errors.length > 0 && (
        <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <AlertCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-destructive">File validation failed:</p>
              <ul className="text-sm text-destructive/80 space-y-1">
                {validation.errors.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {validation.isValid && validation.duration && validation.size && (
        <div className="mt-4 p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="text-secondary font-medium">File validated successfully</span>
            <div className="flex space-x-4 text-muted-foreground">
              <span>Duration: {formatDuration(validation.duration)}</span>
              <span>Size: {formatFileSize(validation.size)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}