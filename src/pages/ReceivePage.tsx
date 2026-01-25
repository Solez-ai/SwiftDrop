import { useState } from 'react';
import { ArrowLeft, Download, Check, AlertCircle, File, Loader2, FileArchive } from 'lucide-react';
import JSZip from 'jszip';
import { useNavigate } from 'react-router-dom';
import { CodeInput } from '@/components/CodeInput';
import { ProgressBar } from '@/components/ProgressBar';
import {
  getTransferByCode,
  downloadFile,
  getFileBlob,
  markAsDownloaded,
  formatFileSize,
  TransferInfo
} from '@/lib/fileTransfer';

type ReceiveState = 'enter-code' | 'verifying' | 'ready' | 'downloading' | 'complete' | 'error';

export function ReceivePage() {
  const navigate = useNavigate();
  const [state, setState] = useState<ReceiveState>('enter-code');
  const [transfer, setTransfer] = useState<TransferInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const handleCodeComplete = async (code: string) => {
    setState('verifying');
    setError(null);

    try {
      const result = await getTransferByCode(code);

      if (!result) {
        setError('Invalid or expired code');
        setState('error');
        return;
      }

      setTransfer(result);
      setState('ready');
    } catch (err) {
      console.error('Verification failed:', err);
      setError(err instanceof Error ? err.message : 'Verification failed');
      setState('error');
    }
  };

  const handleDownload = async () => {
    if (!transfer) return;

    setState('downloading');
    setDownloadProgress(0);

    try {
      const totalFiles = transfer.files.length;

      for (let i = 0; i < transfer.files.length; i++) {
        const file = transfer.files[i];
        await downloadFile(file.filePath, file.fileName);
        setDownloadProgress(Math.round(((i + 1) / totalFiles) * 100));
      }

      // Mark as downloaded
      await markAsDownloaded(transfer.files.map(f => f.id));

      setState('complete');
    } catch (err) {
      console.error('Download failed:', err);
      setError(err instanceof Error ? err.message : 'Download failed');
      setState('error');
    }
  };

  const handleDownloadZip = async () => {
    if (!transfer) return;

    setState('downloading');
    setDownloadProgress(0);

    try {
      const zip = new JSZip();
      const totalFiles = transfer.files.length;

      for (let i = 0; i < transfer.files.length; i++) {
        const file = transfer.files[i];
        const blob = await getFileBlob(file.filePath);
        zip.file(file.fileName, blob);
        setDownloadProgress(Math.round(((i + 1) / totalFiles) * 50));
      }

      const content = await zip.generateAsync({ type: "blob" }, (metadata) => {
        setDownloadProgress(50 + Math.round(metadata.percent / 2));
      });

      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = `swiftdrop-${new Date().getTime()}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      await markAsDownloaded(transfer.files.map(f => f.id));

      setState('complete');
    } catch (err) {
      console.error('Zip Download failed:', err);
      setError(err instanceof Error ? err.message : 'Zip Download failed');
      setState('error');
    }
  };

  const handleReset = () => {
    setTransfer(null);
    setError(null);
    setDownloadProgress(0);
    setState('enter-code');
  };

  const getTimeRemaining = () => {
    if (!transfer) return '';
    const now = new Date();
    const diff = transfer.expiresAt.getTime() - now.getTime();
    if (diff <= 0) return 'Expired';
    const minutes = Math.floor(diff / 60000);
    return `Expires in ${minutes} min`;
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

      <div className="flex-1 px-5 py-8 max-w-md mx-auto w-full flex flex-col">
        {state === 'enter-code' && (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <h2 className="text-2xl font-bold mb-2 text-center">Receive Files</h2>
            <p className="text-muted-foreground text-sm mb-8 text-center">
              Enter the 6-digit code from sender
            </p>

            <CodeInput onComplete={handleCodeComplete} />
          </div>
        )}

        {state === 'verifying' && (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <Loader2 className="w-12 h-12 animate-spin mb-6" />
            <h2 className="text-xl font-bold mb-2">Verifying Code...</h2>
            <p className="text-muted-foreground text-sm">
              Please wait
            </p>
          </div>
        )}

        {state === 'ready' && transfer && (
          <div className="flex-1 flex flex-col animate-fade-in">
            <h2 className="text-2xl font-bold mb-2">Files Ready</h2>
            <p className="text-xs text-muted-foreground/70 mb-6">
              {getTimeRemaining()}
            </p>

            <div className="space-y-2 mb-6 flex-1 overflow-auto">
              {transfer.files.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
                >
                  <File className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.fileName}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(file.fileSize)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleDownload}
              className="w-full py-4 rounded-xl bg-foreground text-background font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity active:scale-[0.98]"
            >
              <Download className="w-5 h-5" />
              Download {transfer.files.length} file{transfer.files.length > 1 ? 's' : ''}
            </button>

            <button
              onClick={handleDownloadZip}
              className="w-full mt-3 py-4 rounded-xl bg-secondary text-secondary-foreground font-semibold flex items-center justify-center gap-2 hover:bg-secondary/80 transition-colors active:scale-[0.98]"
            >
              <FileArchive className="w-5 h-5" />
              Download all as Zip
            </button>
          </div>
        )}

        {state === 'downloading' && (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
              <Download className="w-8 h-8 animate-pulse-subtle" />
            </div>
            <h2 className="text-xl font-bold mb-2">Downloading...</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Saving files to your device
            </p>
            <div className="w-full max-w-xs">
              <ProgressBar progress={downloadProgress} label={`${downloadProgress}%`} />
            </div>
          </div>
        )}

        {state === 'complete' && (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
              <Check className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold mb-2">Download Complete</h2>
            <p className="text-muted-foreground text-sm mb-8 text-center">
              Files saved to your device
            </p>

            <button
              onClick={handleReset}
              className="py-3 px-6 rounded-xl bg-secondary hover:bg-accent transition-colors font-medium"
            >
              Receive More
            </button>
          </div>
        )}

        {state === 'error' && (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold mb-2">
              {error?.includes('expired') ? 'Code Expired' : 'Error'}
            </h2>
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