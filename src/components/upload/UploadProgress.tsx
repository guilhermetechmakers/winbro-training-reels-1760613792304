import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  X, 
  Clock, 
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { UploadProgressProps } from '@/types/upload';

export function UploadProgress({
  fileName,
  progress,
  status,
  onCancel,
  error,
  uploadId
}: UploadProgressProps) {
  const getStatusIcon = () => {
    switch (status) {
      case 'uploading':
        return <Loader2 className="h-5 w-5 animate-spin text-primary" />;
      case 'processing':
        return <Clock className="h-5 w-5 text-accent animate-pulse" />;
      case 'complete':
        return <CheckCircle className="h-5 w-5 text-secondary" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-destructive" />;
      case 'cancelled':
        return <X className="h-5 w-5 text-muted-foreground" />;
      default:
        return <Upload className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'uploading':
        return 'Uploading...';
      case 'processing':
        return 'Processing video...';
      case 'complete':
        return 'Upload complete!';
      case 'error':
        return 'Upload failed';
      case 'cancelled':
        return 'Upload cancelled';
      default:
        return 'Preparing...';
    }
  };


  const canCancel = status === 'uploading' || status === 'processing';

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <div className="flex-shrink-0">
              {getStatusIcon()}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <h4 className="text-sm font-medium text-foreground truncate">
                  {fileName}
                </h4>
                <Badge 
                  variant="secondary" 
                  className={cn(
                    "text-xs",
                    status === 'complete' && "bg-secondary/20 text-secondary",
                    status === 'error' && "bg-destructive/20 text-destructive",
                    status === 'cancelled' && "bg-muted/20 text-muted-foreground"
                  )}
                >
                  {getStatusText()}
                </Badge>
              </div>

              {status === 'uploading' && (
                <div className="space-y-2">
                  <Progress 
                    value={progress} 
                    className="h-2"
                  />
                  <p className="text-xs text-muted-foreground">
                    {Math.round(progress)}% uploaded
                  </p>
                </div>
              )}

              {status === 'processing' && (
                <div className="space-y-2">
                  <Progress 
                    value={progress} 
                    className="h-2"
                  />
                  <p className="text-xs text-muted-foreground">
                    Converting to HLS format and generating thumbnails...
                  </p>
                </div>
              )}

              {status === 'complete' && (
                <div className="space-y-2">
                  <Progress 
                    value={100} 
                    className="h-2"
                  />
                  <p className="text-xs text-secondary">
                    Video is ready for review and publishing
                  </p>
                </div>
              )}

              {status === 'error' && error && (
                <div className="space-y-2">
                  <p className="text-xs text-destructive">
                    {error}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Please try uploading again or contact support if the issue persists.
                  </p>
                </div>
              )}

              {status === 'cancelled' && (
                <p className="text-xs text-muted-foreground">
                  Upload was cancelled. You can start a new upload.
                </p>
              )}

              {uploadId && (
                <p className="text-xs text-muted-foreground mt-2">
                  Upload ID: {uploadId}
                </p>
              )}
            </div>
          </div>

          {canCancel && onCancel && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onCancel}
              className="flex-shrink-0 text-muted-foreground hover:text-destructive"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}