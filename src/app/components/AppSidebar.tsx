import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Home,
  Layers,
  LogIn,
  Type,
  User,
  UserPlus,
  X,
  Zap,
} from 'lucide-react';
import { AppCard } from './AppCard';
import { Screen } from '../types';

interface AppSidebarProps {
  open: boolean;
  activeScreen: Screen;
  onClose: () => void;
  onNavigate: (screen: Screen) => void;
}

export function AppSidebar({
  open,
  activeScreen,
  onClose,
  onNavigate,
}: AppSidebarProps) {
  const navItems = [
    { id: 'home' as Screen, label: 'Башкы бет', icon: Home },
    { id: 'categories' as Screen, label: 'Сабактар', icon: Layers },
    { id: 'practice' as Screen, label: 'Практика', icon: Zap },
    { id: 'flashcards' as Screen, label: 'Карточкалар', icon: BookOpen },
    { id: 'sentence-builder' as Screen, label: 'Сүйлөм түзүү', icon: Type },
    { id: 'quiz' as Screen, label: 'Квиз', icon: CheckCircle2 },
    { id: 'progress' as Screen, label: 'Прогресс', icon: BarChart3 },
    { id: 'profile' as Screen, label: 'Профиль', icon: User },
  ];

  const accountItems = [
    { id: 'login' as Screen, label: 'Кирүү', icon: LogIn },
    { id: 'signup' as Screen, label: 'Катталуу', icon: UserPlus },
  ];

  return (
    <div className={`fixed inset-0 z-40 ${open ? '' : 'pointer-events-none'}`}>
      <button
        className={`absolute inset-0 bg-black/30 transition-opacity ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        aria-label="Close sidebar overlay"
        onClick={onClose}
      />

      <div
        className={`absolute left-0 top-0 h-full w-[280px] bg-sidebar text-sidebar-foreground border-r border-sidebar-border shadow-[0_20px_48px_rgba(31,31,31,0.18)] transition-transform ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Кыргызча ↔ English</p>
            <p className="text-lg font-semibold">Learn Kyrgyz</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="w-9 h-9 rounded-xl bg-card border border-border flex items-center justify-center"
          >
            <X className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>

        <div className="px-4">
          <AppCard className="p-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                АА
              </div>
              <div>
                <p className="font-semibold">Айгүл Асанова</p>
                <p className="text-xs text-muted-foreground">Башталгыч деңгээл</p>
              </div>
            </div>
          </AppCard>
        </div>

        <div className="px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all ${
                  isActive
                    ? 'bg-primary/20 text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-sidebar-accent'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={2.2} />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 px-4">
          <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-2">
            Аккаунт
          </p>
          <div className="space-y-2">
            {accountItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl border border-border bg-card text-foreground hover:shadow-md transition-all"
                >
                  <Icon className="w-5 h-5" strokeWidth={2.2} />
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
