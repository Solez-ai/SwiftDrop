import { Upload, File, X, AlertCircle } from 'lucide-react';
import { useState, useRef, DragEvent } from 'react';

interface SelectedFile {
  file: File;
  id: string;
}

interface FileUploadProps {
  onFilesSelected: (files: File[]) => void;
  maxSizeMB?: number;
}

export function FileUpload({ onFilesSelected, maxSizeMB = 100 }: FileUploadProps) {
  const [files, setFiles] = useState<SelectedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateAndAddFiles = (newFiles: FileList | File[]) => {
    setError(null);
    const fileArray = Array.from(newFiles);
    
    for (const file of fileArray) {
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`File "${file.name}" exceeds ${maxSizeMB}MB limit`);
        return;
      }
    }

    const selectedFiles: SelectedFile[] = fileArray.map(file => ({
      file,
      id: `${file.name}-${Date.now()}-${Math.random()}`
    }));

    const updated = [...files, ...selectedFiles];
    setFiles(updated);
    onFilesSelected(updated.map(f => f.file));
  };

  const removeFile = (id: string) => {
    const updated = files.filter(f => f.id !== id);
    setFiles(updated);
    onFilesSelected(updated.map(f => f.file));
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length) {
      validateAndAddFiles(e.dataTransfer.files);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all
          ${isDragging ? 'border-foreground bg-accent' : 'border-border hover:border-muted-foreground hover:bg-secondary'}
        `}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          onChange={(e) => e.target.files && validateAndAddFiles(e.target.files)}
          className="hidden"
        />
        
        <Upload className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
        <p className="text-sm font-medium mb-1">Tap to select files</p>
        <p className="text-xs text-muted-foreground">or drag and drop</p>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map(({ file, id }) => (
            <div
              key={id}
              className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border animate-fade-in"
            >
              <File className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">{formatSize(file.size)}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(id);
                }}
                className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
