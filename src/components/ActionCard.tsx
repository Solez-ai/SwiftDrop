import { ReactNode } from 'react';

interface ActionCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

export function ActionCard({ icon, title, description, onClick }: ActionCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full p-6 rounded-2xl bg-card border border-border hover:bg-accent transition-all duration-200 text-left group active:scale-[0.98]"
    >
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-secondary group-hover:bg-muted transition-colors">
          {icon}
        </div>
        <div className="flex-1 pt-1">
          <h3 className="text-lg font-semibold mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </button>
  );
}
