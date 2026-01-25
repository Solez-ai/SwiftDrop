import { supabase } from '@/integrations/supabase/client';

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
const EXPIRATION_MINUTES = 30;

// Generate a unique 6-digit code
async function generateUniqueCode(): Promise<string> {
  const maxAttempts = 10;

  for (let i = 0; i < maxAttempts; i++) {
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    // Check if code already exists
    const { data } = await supabase
      .from('file_transfers')
      .select('code')
      .eq('code', code)
      .gt('expires_at', new Date().toISOString())
      .maybeSingle();

    if (!data) {
      return code;
    }
  }

  throw new Error('Failed to generate unique code');
}

export interface UploadResult {
  code: string;
  expiresAt: Date;
  fileCount: number;
}

export interface TransferFile {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string | null;
  filePath: string;
}

export interface TransferInfo {
  files: TransferFile[];
  expiresAt: Date;
  createdAt: Date;
}

// Upload files and return the access code
export async function uploadFiles(
  files: File[],
  onProgress?: (progress: number) => void
): Promise<UploadResult> {
  // Validate file sizes
  for (const file of files) {
    if (file.size > MAX_FILE_SIZE) {
      throw new Error(`File "${file.name}" exceeds 100MB limit`);
    }
  }

  const code = await generateUniqueCode();
  const expiresAt = new Date(Date.now() + EXPIRATION_MINUTES * 60 * 1000);

  let uploaded = 0;
  const totalSize = files.reduce((sum, f) => sum + f.size, 0);
  let uploadedSize = 0;

  for (const file of files) {
    const filePath = `${code}/${Date.now()}-${file.name}`;

    // Upload to storage with progress tracking
    const { error: uploadError } = await supabase.storage
      .from('transfers')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      throw new Error(`Failed to upload "${file.name}": ${uploadError.message}`);
    }

    // Create transfer record
    const { error: dbError } = await supabase
      .from('file_transfers')
      .insert({
        code,
        file_name: file.name,
        file_path: filePath,
        file_size: file.size,
        file_type: file.type || null,
        expires_at: expiresAt.toISOString(),
      });

    if (dbError) {
      // Clean up uploaded file on failure
      await supabase.storage.from('transfers').remove([filePath]);
      console.error('Database error:', dbError);
      throw new Error(`Failed to register "${file.name}"`);
    }

    uploaded++;
    uploadedSize += file.size;
    onProgress?.(Math.round((uploadedSize / totalSize) * 100));
  }

  return {
    code,
    expiresAt,
    fileCount: uploaded,
  };
}

// Get transfer info by code
export async function getTransferByCode(code: string): Promise<TransferInfo | null> {
  const { data, error } = await supabase
    .from('file_transfers')
    .select('*')
    .eq('code', code)
    .gt('expires_at', new Date().toISOString());

  if (error) {
    console.error('Fetch error:', error);
    throw new Error('Failed to fetch transfer');
  }

  if (!data || data.length === 0) {
    return null;
  }

  return {
    files: data.map((t) => ({
      id: t.id,
      fileName: t.file_name,
      fileSize: t.file_size,
      fileType: t.file_type,
      filePath: t.file_path,
    })),
    expiresAt: new Date(data[0].expires_at),
    createdAt: new Date(data[0].created_at),
  };
}

// Download a file
export async function downloadFile(filePath: string, fileName: string): Promise<void> {
  const { data, error } = await supabase.storage
    .from('transfers')
    .download(filePath);

  if (error) {
    console.error('Download error:', error);
    throw new Error('Failed to download file');
  }

  // Create download link
  const url = URL.createObjectURL(data);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Get file blob
export async function getFileBlob(filePath: string): Promise<Blob> {
  const { data, error } = await supabase.storage
    .from('transfers')
    .download(filePath);

  if (error) {
    console.error('Download error:', error);
    throw new Error('Failed to download file');
  }

  return data;
}

// Mark files as downloaded
export async function markAsDownloaded(fileIds: string[]): Promise<void> {
  const { error } = await supabase
    .from('file_transfers')
    .update({
      downloaded: true,
      downloaded_at: new Date().toISOString()
    })
    .in('id', fileIds);

  if (error) {
    console.error('Update error:', error);
  }
}

// Format file size for display
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}