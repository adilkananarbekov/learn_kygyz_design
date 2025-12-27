import { Bell, Menu } from 'lucide-react';

interface TopNavProps {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
  onActionClick?: () => void;
  tone?: 'light' | 'dark';
}

export function TopNav({
  title,
  subtitle = 'Кыргызча ↔ English',
  onMenuClick,
  onActionClick,
  tone = 'light',
}: TopNavProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={`sticky top-0 z-30 backdrop-blur border-b ${
        isDark ? 'bg-white/10 border-white/20' : 'bg-background/85 border-border'
      }`}
    >
      <div className="max-w-[390px] mx-auto px-4 py-3 flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all ${
            isDark ? 'bg-white/15 border border-white/20' : 'bg-card border border-border'
          }`}
        >
          <Menu
            className={`w-5 h-5 ${isDark ? 'text-white' : 'text-foreground'}`}
            strokeWidth={2.2}
          />
        </button>

        <div className="flex-1 text-center">
          <div
            className={`text-[18px] font-semibold ${
              isDark ? 'text-white' : 'text-foreground'
            }`}
          >
            {title}
          </div>
          <div
            className={`text-[11px] ${
              isDark ? 'text-white/70' : 'text-muted-foreground'
            }`}
          >
            {subtitle}
          </div>
        </div>

        <button
          onClick={onActionClick}
          aria-label="Notifications"
          className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition-all ${
            isDark ? 'bg-white/15 border border-white/20' : 'bg-card border border-border'
          }`}
        >
          <Bell
            className={`w-5 h-5 ${isDark ? 'text-white' : 'text-foreground'}`}
            strokeWidth={2.2}
          />
        </button>
      </div>
    </div>
  );
}
