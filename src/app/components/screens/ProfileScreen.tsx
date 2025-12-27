import { LogIn, LogOut, Languages, Sun } from 'lucide-react';
import { AppCard } from '../AppCard';
import { AppButton } from '../AppButton';
import { Screen } from '../../types';

interface ProfileScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="p-6">
        <h1 className="text-[28px] font-bold text-foreground">Профиль</h1>
        <p className="text-muted-foreground">
          Сиздин прогресс жана жеке жөндөөлөр
        </p>
      </div>

      <div className="px-4 mb-6">
        <AppCard className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
              АА
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-foreground mb-1">
                Айгүл Асанова
              </h2>
              <p className="text-sm text-muted-foreground">
                Башталгыч деңгээл · 12 күн катар
              </p>
            </div>
          </div>
        </AppCard>
      </div>

      <div className="px-4 mb-6">
        <h3 className="font-semibold text-foreground mb-3">Статистика</h3>
        <div className="grid grid-cols-3 gap-3">
          <AppCard className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground mb-1">347</div>
            <div className="text-sm text-muted-foreground">Сөздөр</div>
          </AppCard>
          <AppCard className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground mb-1">23</div>
            <div className="text-sm text-muted-foreground">Тесттер</div>
          </AppCard>
          <AppCard className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground mb-1">12</div>
            <div className="text-sm text-muted-foreground">Күн</div>
          </AppCard>
        </div>
      </div>

      <div className="px-4 mb-6">
        <h3 className="font-semibold text-foreground mb-3">Параметрлер</h3>
        <div className="space-y-3">
          <AppCard className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                  <Languages className="w-5 h-5 text-primary" strokeWidth={2} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Тил багыты</h4>
                  <p className="text-sm text-muted-foreground">
                    Кыргызча ↔ English
                  </p>
                </div>
              </div>
              <button className="px-4 py-2 rounded-[14px] bg-muted text-foreground text-sm font-medium hover:bg-muted/80 transition-colors">
                Өзгөртүү
              </button>
            </div>
          </AppCard>

          <AppCard className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Sun className="w-5 h-5 text-accent" strokeWidth={2} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Тема</h4>
                  <p className="text-sm text-muted-foreground">Жарык</p>
                </div>
              </div>
              <button className="px-4 py-2 rounded-[14px] bg-muted text-foreground text-sm font-medium hover:bg-muted/80 transition-colors">
                Өзгөртүү
              </button>
            </div>
          </AppCard>
        </div>
      </div>

      <div className="px-4 space-y-3">
        <AppButton
          variant="outlined"
          fullWidth
          onClick={() => onNavigate('login')}
          className="flex items-center justify-center gap-2"
        >
          <LogIn className="w-5 h-5" strokeWidth={2} />
          <span>Кирүү</span>
        </AppButton>

        <AppButton
          variant="primary"
          fullWidth
          onClick={() => onNavigate('signup')}
          className="flex items-center justify-center gap-2"
        >
          <span>Катталуу</span>
        </AppButton>

        <AppButton
          variant="danger"
          fullWidth
          onClick={() => {
            if (confirm('Бардык прогрессти өчүрөсүзбү?')) {
              alert('Прогресс өчүрүлдү');
            }
          }}
        >
          Прогрессти өчүрүү
        </AppButton>

        <AppButton
          variant="outlined"
          fullWidth
          onClick={() => onNavigate('login')}
          className="flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" strokeWidth={2} />
          <span>Чыгуу</span>
        </AppButton>
      </div>
    </div>
  );
}
