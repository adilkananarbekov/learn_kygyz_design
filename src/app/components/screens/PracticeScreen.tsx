import { Book, Zap, Target } from 'lucide-react';
import { AppCard } from '../AppCard';
import { AppButton } from '../AppButton';
import { Screen } from '../../types';

interface PracticeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function PracticeScreen({ onNavigate }: PracticeScreenProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="p-6">
        <h1 className="text-[28px] font-bold text-foreground mb-2">
          Практика
        </h1>
        <p className="text-muted-foreground">
          Билимиңизди бекемдеп, күн сайын активдүү болуңуз
        </p>
      </div>

      <div className="px-4 mb-6">
        <AppCard className="p-5 bg-primary/5 border-primary/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-primary" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">
                Тез практика
              </h3>
              <p className="text-sm text-muted-foreground">
                5–10 мүнөт менен күнүмдүк максатыңызга жакындайсыз
              </p>
            </div>
          </div>
        </AppCard>
      </div>

      <div className="px-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <AppButton size="sm" onClick={() => onNavigate('flashcards')}>
            Карточкалар
          </AppButton>
          <AppButton size="sm" variant="outlined" onClick={() => onNavigate('sentence-builder')}>
            Сүйлөм түзүү
          </AppButton>
          <AppButton size="sm" variant="accent" onClick={() => onNavigate('quiz')}>
            Тез квиз
          </AppButton>
        </div>
      </div>

      <div className="px-4 space-y-4">
        <AppCard className="p-5">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-14 h-14 rounded-[16px] bg-gradient-to-br from-primary to-[#F7C15C] flex items-center justify-center flex-shrink-0">
              <Book className="w-7 h-7 text-foreground" strokeWidth={2.5} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">
                Жаңы сөздөр
              </h3>
              <p className="text-sm text-muted-foreground">
                Бүгүнкү 15 жаңы сөз
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <AppButton size="sm" fullWidth onClick={() => onNavigate('flashcards')}>
              Карточкалар
            </AppButton>
            <AppButton size="sm" variant="outlined" fullWidth onClick={() => onNavigate('quiz')}>
              Тез тест
            </AppButton>
          </div>
        </AppCard>

        <AppCard className="p-5">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-14 h-14 rounded-[16px] bg-gradient-to-br from-accent to-[#B71C1C] flex items-center justify-center flex-shrink-0">
              <Target className="w-7 h-7 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">
                Грамматика
              </h3>
              <p className="text-sm text-muted-foreground">
                Этиштердин келер чагы
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <AppButton size="sm" fullWidth onClick={() => onNavigate('flashcards')}>
              Карточкалар
            </AppButton>
            <AppButton size="sm" variant="outlined" fullWidth onClick={() => onNavigate('quiz')}>
              Тез тест
            </AppButton>
          </div>
        </AppCard>

        <AppCard className="p-5">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-14 h-14 rounded-[16px] bg-gradient-to-br from-[#1976D2] to-[#1565C0] flex items-center justify-center flex-shrink-0">
              <Zap className="w-7 h-7 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">
                Сүйлөмдөр
              </h3>
              <p className="text-sm text-muted-foreground">
                Күнүмдүк сүйлөмдөрдү түзүү
              </p>
            </div>
          </div>
          <AppButton
            size="sm"
            variant="outlined"
            fullWidth
            onClick={() => onNavigate('sentence-builder')}
          >
            Сүйлөм түзүү
          </AppButton>
        </AppCard>
      </div>
    </div>
  );
}
