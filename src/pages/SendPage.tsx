import { useState } from 'react';
import { ArrowLeft, Upload, Check, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FileUpload } from '@/components/FileUpload';
import { ProgressBar } from '@/components/ProgressBar';
import { CodeDisplay } from '@/components/CodeDisplay';
import { uploadFiles, UploadResult } from '@/lib/fileTransfer';

type SendState = 'select' | 'uploading' | 'complete' | 'error';

export function SendPage() {
  const navigate = useNavigate();
  const [state, setState] = useState<SendState>('select');
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async () => {
    if (files.length === 0) return;

    setState('uploading');
    setProgress(0);
    setError(null);

    try {
      const uploadResult = await uploadFiles(files, (p) => setProgress(p));
      setResult(uploadResult);
      setState('complete');
    } catch (err) {
      console.error('Upload failed:', err);
      setError(err instanceof Error ? err.message : 'Upload failed');
      setState('error');
    }
  };

  const handleReset = () => {
    setFiles([]);
    setProgress(0);
    setResult(null);
    setError(null);
    setState('select');
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="px-5 py-4 border-b border-divider">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      <div className="flex-1 px-5 py-8 max-w-md mx-auto w-full">
        {state === 'select' && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-2">Send Files</h2>
            <p className="text-muted-foreground mb-1">
              Select files to share. Maximum 100MB per file.
            </p>
            <p className="text-xs text-muted-foreground/70 mb-6">
              Files auto-delete after 30 minutes
            </p>

            <FileUpload onFilesSelected={setFiles} maxSizeMB={100} />

            {files.length > 0 && (
              <button
                onClick={handleUpload}
                className="w-full mt-6 py-4 rounded-xl bg-foreground text-background font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity active:scale-[0.98]"
              >
                <Upload className="w-5 h-5" />
                Upload {files.length} file{files.length > 1 ? 's' : ''}
              </button>
            )}
          </div>
        )}

        {state === 'uploading' && (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
              <Upload className="w-8 h-8 animate-pulse-subtle" />
            </div>
            <h2 className="text-xl font-bold mb-2">Uploading...</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Please wait while your files upload
            </p>
            <div className="w-full max-w-xs">
              <ProgressBar progress={progress} label={`${Math.round(progress)}%`} />
            </div>
          </div>
        )}

        {state === 'complete' && result && (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
              <Check className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold mb-2">Upload Complete</h2>
            <p className="text-muted-foreground text-sm mb-2 text-center">
              Share this code with the recipient.
            </p>
            <p className="text-xs text-muted-foreground/70 mb-8">
              Expires in 30 minutes
            </p>
            
            <CodeDisplay code={result.code} />

            <button
              onClick={handleReset}
              className="mt-8 py-3 px-6 rounded-xl bg-secondary hover:bg-accent transition-colors font-medium"
            >
              Send Another
            </button>
          </div>
        )}

        {state === 'error' && (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold mb-2">Upload Failed</h2>
            <p className="text-muted-foreground text-sm mb-8 text-center">
              {error || 'Something went wrong. Please try again.'}
            </p>

            <button
              onClick={handleReset}
              className="py-3 px-6 rounded-xl bg-secondary hover:bg-accent transition-colors font-medium"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}