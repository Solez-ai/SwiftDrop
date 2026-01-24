import { Send, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ActionCard } from '@/components/ActionCard';
export function HomePage() {
  const navigate = useNavigate();
  return <div className="flex-1 flex flex-col px-5 py-8">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="text-3xl font-bold mb-3 tracking-tight">Quick Transfer</h1>
          <p className="text-muted-foreground">
            Share files instantly with a 6-digit code. Files expire in 1 hour.
          </p>
        </div>

        <div className="space-y-4 animate-slide-up">
          <ActionCard icon={<Send className="w-6 h-6" />} title="Send Files" description="Upload files and get a code to share with the recipient" onClick={() => navigate('/send')} />
          
          <ActionCard icon={<Download className="w-6 h-6" />} title="Receive Files" description="Enter a 6-digit code to download shared files" onClick={() => navigate('/receive')} />
        </div>
      </div>

      <div className="text-center pt-8 safe-area-bottom">
        <p className="text-xs text-muted-foreground">Files are automatically deleted after 30 Minutes</p>
      </div>
    </div>;
}