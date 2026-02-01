'use client';

import { useDropzone, type Accept } from 'react-dropzone';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { type ReactNode } from 'react';

interface FileUploadCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  onFilesSelect: (files: File[]) => void;
  maxFiles?: number;
  maxSize?: number; // in bytes
  accept?: Accept;
  multiple?: boolean;
}

const DEFAULT_MAX_SIZE = 5 * 1024 * 1024; // 5MB

export function FileUploadCard({
  title,
  description,
  icon,
  onFilesSelect,
  maxFiles = 1,
  maxSize = DEFAULT_MAX_SIZE,
  accept = { 'application/pdf': ['.pdf'] },
  multiple = false,
}: FileUploadCardProps) {
  const { toast } = useToast();

  const onDrop = (acceptedFiles: File[], rejectedFiles: any[]) => {
    if (rejectedFiles.length > 0) {
      rejectedFiles.forEach(({ errors }) => {
        errors.forEach((error: any) => {
          toast({
            title: 'File Upload Error',
            description: error.message,
            variant: 'destructive',
          });
        });
      });
    }

    if (acceptedFiles.length > 0) {
      onFilesSelect(acceptedFiles);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    maxFiles,
    multiple,
  });

  return (
    <Card
      {...getRootProps()}
      className={cn(
        'cursor-pointer transition-all hover:border-primary',
        isDragActive && 'border-primary ring-2 ring-primary'
      )}
    >
      <CardContent className="flex flex-col items-center justify-center p-6 text-center space-y-2 h-full">
        <input {...getInputProps()} />
        <div className="rounded-full bg-secondary p-3">{icon}</div>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
        <p className="text-xs text-primary font-medium">
          {isDragActive ? 'Drop files here...' : 'Click or drag & drop to upload'}
        </p>
      </CardContent>
    </Card>
  );
}
