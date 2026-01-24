interface ProgressBarProps {
  progress: number;
  label?: string;
}

export function ProgressBar({ progress, label }: ProgressBarProps) {
  return (
    <div className="space-y-2">
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-foreground rounded-full transition-all duration-300 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
      {label && (
        <p className="text-xs text-muted-foreground text-center">{label}</p>
      )}
    </div>
  );
}
