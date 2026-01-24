import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface CodeDisplayProps {
  code: string;
}

export function CodeDisplay({ code }: CodeDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="animate-scale-in">
      <div className="flex justify-center gap-2 mb-6">
        {code.split('').map((digit, index) => (
          <div
            key={index}
            className="w-12 h-14 rounded-xl bg-card border-2 border-border flex items-center justify-center text-2xl font-bold tracking-wider"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {digit}
          </div>
        ))}
      </div>
      
      <button
        onClick={handleCopy}
        className="flex items-center justify-center gap-2 mx-auto px-5 py-2.5 rounded-xl bg-secondary hover:bg-accent transition-colors text-sm font-medium"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            Copy Code
          </>
        )}
      </button>
    </div>
  );
}
