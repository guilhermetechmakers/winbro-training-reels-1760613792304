import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Upload, 
  Video, 
  FileText, 
  CheckCircle, 
  ArrowLeft,
  Clock,
  FileVideo,
  Settings
} from "lucide-react";
import { VideoUploadDropzone } from "@/components/upload/VideoUploadDropzone";
import { UploadProgress } from "@/components/upload/UploadProgress";
import { VideoMetadataForm } from "@/components/upload/VideoMetadataForm";
import { useVideoUpload } from "@/hooks/useVideoUpload";
import type { VideoMetadataFormData } from "@/types/upload";
import { cn } from "@/lib/utils";

type UploadStep = 'upload' | 'metadata' | 'processing' | 'complete';

export function UploadContentPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<UploadStep>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const {
    uploadState,
    startUpload,
    cancelUpload,
    resetUpload,
    isUploading
  } = useVideoUpload();

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setCurrentStep('metadata');
  };

  const handleMetadataSubmit = (metadata: VideoMetadataFormData) => {
    if (selectedFile) {
      // Convert form data to API format
      const apiMetadata = {
        title: metadata.title,
        description: metadata.description || '',
        tags: metadata.tags,
        machineModel: metadata.machineModel || '',
        processStep: metadata.processStep || '',
        tooling: metadata.tooling || []
      };
      startUpload(selectedFile, apiMetadata);
      setCurrentStep('processing');
    }
  };

  const handleCancel = () => {
    if (isUploading) {
      cancelUpload();
    } else {
      resetUpload();
      setCurrentStep('upload');
      setSelectedFile(null);
    }
  };

  const handleBackToUpload = () => {
    resetUpload();
    setCurrentStep('upload');
    setSelectedFile(null);
  };

  const handleViewReel = () => {
    if (uploadState.reelId) {
      navigate(`/reel/${uploadState.reelId}`);
    }
  };

  const handleManageContent = () => {
    navigate('/manage-content');
  };

  const getStepIcon = (step: UploadStep, isActive: boolean, isCompleted: boolean) => {
    const baseClasses = "h-5 w-5";
    const activeClasses = isActive ? "text-primary" : "text-muted-foreground";
    const completedClasses = isCompleted ? "text-secondary" : "";

    switch (step) {
      case 'upload':
        return <Upload className={cn(baseClasses, isActive ? activeClasses : completedClasses)} />;
      case 'metadata':
        return <FileText className={cn(baseClasses, isActive ? activeClasses : completedClasses)} />;
      case 'processing':
        return <Clock className={cn(baseClasses, isActive ? activeClasses : completedClasses)} />;
      case 'complete':
        return <CheckCircle className={cn(baseClasses, isActive ? activeClasses : completedClasses)} />;
      default:
        return <Video className={cn(baseClasses, activeClasses)} />;
    }
  };

  const isStepCompleted = (step: UploadStep): boolean => {
    switch (step) {
      case 'upload':
        return selectedFile !== null;
      case 'metadata':
        return currentStep === 'processing' || currentStep === 'complete';
      case 'processing':
        return uploadState.status === 'complete';
      case 'complete':
        return uploadState.status === 'complete';
      default:
        return false;
    }
  };

  const steps: { key: UploadStep; label: string; description: string }[] = [
    { key: 'upload', label: 'Upload Video', description: 'Select your training reel' },
    { key: 'metadata', label: 'Add Details', description: 'Title, tags, and metadata' },
    { key: 'processing', label: 'Processing', description: 'Converting and optimizing' },
    { key: 'complete', label: 'Complete', description: 'Ready for review' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(-1)}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Upload Training Reel</h1>
                <p className="text-sm text-muted-foreground">
                  Share your operational knowledge with short instructional videos
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-xs">
                <FileVideo className="h-3 w-3 mr-1" />
                Max 30s
              </Badge>
              <Badge variant="outline" className="text-xs">
                <Settings className="h-3 w-3 mr-1" />
                Auto-processed
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <React.Fragment key={step.key}>
                  <div className="flex flex-col items-center space-y-2">
                    <div className={cn(
                      "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200",
                      currentStep === step.key && "border-primary bg-primary/10",
                      isStepCompleted(step.key) && currentStep !== step.key && "border-secondary bg-secondary/10",
                      currentStep !== step.key && !isStepCompleted(step.key) && "border-muted-foreground/25"
                    )}>
                      {getStepIcon(step.key, currentStep === step.key, isStepCompleted(step.key))}
                    </div>
                    <div className="text-center">
                      <p className={cn(
                        "text-sm font-medium",
                        currentStep === step.key ? "text-primary" : 
                        isStepCompleted(step.key) ? "text-secondary" : "text-muted-foreground"
                      )}>
                        {step.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={cn(
                      "flex-1 h-0.5 mx-4 transition-colors duration-200",
                      isStepCompleted(step.key) ? "bg-secondary" : "bg-muted-foreground/25"
                    )} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            {/* Step 1: Upload */}
            {currentStep === 'upload' && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-xl font-semibold">Upload Your Training Reel</h2>
                  <p className="text-muted-foreground">
                    Select a video file up to 30 seconds to get started
                  </p>
                </div>
                <VideoUploadDropzone
                  onFileSelect={handleFileSelect}
                  maxSize={100}
                  maxDuration={30}
                />
              </div>
            )}

            {/* Step 2: Metadata */}
            {currentStep === 'metadata' && selectedFile && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-xl font-semibold">Add Video Details</h2>
                  <p className="text-muted-foreground">
                    Help others find and understand your training reel
                  </p>
                </div>
                <VideoMetadataForm
                  onSubmit={handleMetadataSubmit}
                  onCancel={handleBackToUpload}
                  isLoading={isUploading}
                />
              </div>
            )}

            {/* Step 3: Processing */}
            {currentStep === 'processing' && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-xl font-semibold">Processing Your Video</h2>
                  <p className="text-muted-foreground">
                    Your video is being converted and optimized for playback
                  </p>
                </div>
                <UploadProgress
                  fileName={selectedFile?.name || 'Unknown file'}
                  progress={uploadState.progress}
                  status={uploadState.status === 'idle' ? 'uploading' : uploadState.status}
                  onCancel={handleCancel}
                  error={uploadState.error}
                  uploadId={uploadState.uploadId}
                />
              </div>
            )}

            {/* Step 4: Complete */}
            {currentStep === 'complete' && uploadState.status === 'complete' && (
              <div className="space-y-6">
                <div className="text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-8 w-8 text-secondary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">Upload Complete!</h2>
                    <p className="text-muted-foreground">
                      Your training reel has been successfully uploaded and processed
                    </p>
                  </div>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">{selectedFile?.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Ready for review and publishing
                          </p>
                        </div>
                        <Badge variant="secondary" className="bg-secondary/20 text-secondary">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Processed
                        </Badge>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex justify-end space-x-3">
                        <Button
                          variant="outline"
                          onClick={handleManageContent}
                        >
                          Manage Content
                        </Button>
                        {uploadState.reelId && (
                          <Button onClick={handleViewReel}>
                            View Reel
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
