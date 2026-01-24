import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import logo from '@/assets/logo.png';

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="safe-area-top sticky top-0 z-50 glass border-b border-divider">
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="SwiftDrop"
            className="w-9 h-9 rounded-xl"
          />
          <span className="text-lg font-semibold tracking-tight">SwiftDrop</span>
        </div>

        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-secondary hover:bg-accent transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
      </div>
    </header>
  );
}
