import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Tag, Settings, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';

const videoMetadataSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  description: z.string().max(500, 'Description must be less than 500 characters').optional(),
  tags: z.array(z.string()).min(1, 'At least one tag is required').max(10, 'Maximum 10 tags allowed'),
  machineModel: z.string().max(50, 'Machine model must be less than 50 characters').optional(),
  processStep: z.string().max(50, 'Process step must be less than 50 characters').optional(),
  tooling: z.array(z.string()).max(10, 'Maximum 10 tooling items allowed').optional(),
});

type VideoMetadataFormData = z.infer<typeof videoMetadataSchema>;

interface VideoMetadataFormProps {
  onSubmit: (data: VideoMetadataFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  defaultValues?: Partial<VideoMetadataFormData>;
}

export function VideoMetadataForm({
  onSubmit,
  onCancel,
  isLoading = false,
  defaultValues
}: VideoMetadataFormProps) {
  const [newTag, setNewTag] = React.useState('');
  const [newTooling, setNewTooling] = React.useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid }
  } = useForm<VideoMetadataFormData>({
    resolver: zodResolver(videoMetadataSchema),
    defaultValues: {
      title: '',
      description: '',
      tags: [],
      machineModel: '',
      processStep: '',
      tooling: [],
      ...defaultValues
    }
  });

  const watchedTags = watch('tags') || [];
  const watchedTooling = watch('tooling') || [];

  const addTag = () => {
    if (newTag.trim() && !watchedTags.includes(newTag.trim())) {
      setValue('tags', [...watchedTags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setValue('tags', watchedTags.filter(tag => tag !== tagToRemove));
  };

  const addTooling = () => {
    if (newTooling.trim() && !watchedTooling.includes(newTooling.trim())) {
      setValue('tooling', [...watchedTooling, newTooling.trim()]);
      setNewTooling('');
    }
  };

  const removeTooling = (toolingToRemove: string) => {
    setValue('tooling', watchedTooling.filter(tooling => tooling !== toolingToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      action();
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Settings className="h-5 w-5" />
          <span>Video Metadata</span>
        </CardTitle>
        <CardDescription>
          Add details about your training reel to help others find and understand it.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-medium">
              Title *
            </Label>
            <Input
              id="title"
              {...register('title')}
              placeholder="Enter a descriptive title for your reel"
              className={cn(
                "h-10",
                errors.title && "border-destructive focus:border-destructive"
              )}
            />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Description
            </Label>
            <Textarea
              id="description"
              {...register('description')}
              placeholder="Describe what this reel demonstrates or teaches"
              className={cn(
                "min-h-[80px] resize-none",
                errors.description && "border-destructive focus:border-destructive"
              )}
            />
            {errors.description && (
              <p className="text-xs text-destructive">{errors.description.message}</p>
            )}
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">
              Tags *
            </Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {watchedTags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="flex items-center space-x-1 px-2 py-1"
                >
                  <Tag className="h-3 w-3" />
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex space-x-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => handleKeyPress(e, addTag)}
                placeholder="Add a tag"
                className="h-8"
                disabled={watchedTags.length >= 10}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addTag}
                disabled={!newTag.trim() || watchedTags.includes(newTag.trim()) || watchedTags.length >= 10}
                className="h-8"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            {errors.tags && (
              <p className="text-xs text-destructive">{errors.tags.message}</p>
            )}
          </div>

          {/* Machine Model */}
          <div className="space-y-2">
            <Label htmlFor="machineModel" className="text-sm font-medium">
              Machine Model
            </Label>
            <Input
              id="machineModel"
              {...register('machineModel')}
              placeholder="e.g., CNC-2000, Lathe-X5"
              className={cn(
                "h-10",
                errors.machineModel && "border-destructive focus:border-destructive"
              )}
            />
            {errors.machineModel && (
              <p className="text-xs text-destructive">{errors.machineModel.message}</p>
            )}
          </div>

          {/* Process Step */}
          <div className="space-y-2">
            <Label htmlFor="processStep" className="text-sm font-medium">
              Process Step
            </Label>
            <Input
              id="processStep"
              {...register('processStep')}
              placeholder="e.g., Setup, Operation, Maintenance"
              className={cn(
                "h-10",
                errors.processStep && "border-destructive focus:border-destructive"
              )}
            />
            {errors.processStep && (
              <p className="text-xs text-destructive">{errors.processStep.message}</p>
            )}
          </div>

          {/* Tooling */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">
              Tooling
            </Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {watchedTooling.map((tooling) => (
                <Badge
                  key={tooling}
                  variant="outline"
                  className="flex items-center space-x-1 px-2 py-1"
                >
                  <Wrench className="h-3 w-3" />
                  <span>{tooling}</span>
                  <button
                    type="button"
                    onClick={() => removeTooling(tooling)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex space-x-2">
              <Input
                value={newTooling}
                onChange={(e) => setNewTooling(e.target.value)}
                onKeyPress={(e) => handleKeyPress(e, addTooling)}
                placeholder="Add tooling used"
                className="h-8"
                disabled={watchedTooling.length >= 10}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addTooling}
                disabled={!newTooling.trim() || watchedTooling.includes(newTooling.trim()) || watchedTooling.length >= 10}
                className="h-8"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            {errors.tooling && (
              <p className="text-xs text-destructive">{errors.tooling.message}</p>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-4">
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isLoading}
              >
                Cancel
              </Button>
            )}
            <Button
              type="submit"
              disabled={!isValid || isLoading}
              className="min-w-[120px]"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Processing...
                </>
              ) : (
                'Continue'
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}