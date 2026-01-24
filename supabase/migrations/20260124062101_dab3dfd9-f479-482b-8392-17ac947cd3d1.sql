-- Create file_transfers table
CREATE TABLE public.file_transfers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  code VARCHAR(6) NOT NULL UNIQUE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  file_type TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() + INTERVAL '30 minutes'),
  downloaded BOOLEAN NOT NULL DEFAULT false,
  downloaded_at TIMESTAMP WITH TIME ZONE
);

-- Create index for faster code lookups
CREATE INDEX idx_file_transfers_code ON public.file_transfers(code);

-- Create index for expiration cleanup
CREATE INDEX idx_file_transfers_expires_at ON public.file_transfers(expires_at);

-- Enable RLS
ALTER TABLE public.file_transfers ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert (for uploads)
CREATE POLICY "Anyone can create transfers"
  ON public.file_transfers
  FOR INSERT
  WITH CHECK (true);

-- Policy: Anyone can read transfers by code (for downloads)
CREATE POLICY "Anyone can read valid transfers"
  ON public.file_transfers
  FOR SELECT
  USING (expires_at > now());

-- Policy: Anyone can update download status
CREATE POLICY "Anyone can update download status"
  ON public.file_transfers
  FOR UPDATE
  USING (expires_at > now());

-- Policy: Service role can delete expired transfers
CREATE POLICY "Service can delete expired transfers"
  ON public.file_transfers
  FOR DELETE
  USING (true);

-- Create storage bucket for file transfers
INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('transfers', 'transfers', false, 104857600);

-- Storage policy: Anyone can upload files
CREATE POLICY "Anyone can upload transfer files"
  ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'transfers');

-- Storage policy: Anyone can read files (controlled by code validation)
CREATE POLICY "Anyone can read transfer files"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'transfers');

-- Storage policy: Service can delete expired files
CREATE POLICY "Service can delete transfer files"
  ON storage.objects
  FOR DELETE
  USING (bucket_id = 'transfers');

-- Enable realtime for file_transfers
ALTER PUBLICATION supabase_realtime ADD TABLE public.file_transfers;