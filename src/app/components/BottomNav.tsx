import { School, Zap, BarChart3, User } from 'lucide-react';

type Tab = 'learn' | 'practice' | 'progress' | 'profile';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'learn' as Tab, icon: School, label: 'Үйрөнүү' },
    { id: 'practice' as Tab, icon: Zap, label: 'Практика' },
    { id: 'progress' as Tab, icon: BarChart3, label: 'Прогресс' },
    { id: 'profile' as Tab, icon: User, label: 'Профиль' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur border-t border-border shadow-[0_-10px_24px_rgba(31,31,31,0.12)]">
      <div className="max-w-[390px] mx-auto px-4 py-2.5">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center gap-1.5 py-2 px-3 rounded-2xl transition-all ${
                  isActive
                    ? 'bg-primary/20 text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="w-6 h-6" strokeWidth={2.2} />
                <span className="text-[11px] font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
