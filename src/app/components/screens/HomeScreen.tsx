import { Flame, Book, Target, ChevronRight, Zap, Award } from 'lucide-react';
import { AppCard } from '../AppCard';
import { AppButton } from '../AppButton';
import { Chip } from '../Chip';
import { Screen } from '../../types';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-background">
      <AppCard gradient className="m-4 p-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="white"
              d="M47.5,-57.3C60.1,-47.8,68.2,-31.7,71.4,-15C74.6,1.7,72.9,19,64.5,33.2C56.1,47.4,41,58.5,24.6,63.8C8.2,69.1,-9.5,68.6,-25.5,62.9C-41.5,57.2,-55.8,46.3,-64.3,32.1C-72.8,17.9,-75.5,0.4,-72.3,-15.5C-69.1,-31.4,-60,-45.7,-47.4,-55.2C-34.8,-64.7,-17.4,-69.4,-0.3,-69C16.8,-68.6,33.6,-63.1,47.5,-57.3Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>

        <div className="relative z-10">
          <Chip variant="primary" className="mb-4 bg-white/20 text-white border-white/30">
            Күнүмдүк максат
          </Chip>
          <h1 className="text-white text-[30px] font-bold mb-2">
            Үйрөнө башта
          </h1>
          <p className="text-white/90 mb-6">
            Күнүмдүк практика менен ийгиликке жетиңиз
          </p>
          <AppButton
            variant="primary"
            onClick={() => onNavigate('categories')}
            className="bg-white/90 text-foreground hover:bg-white"
          >
            Жаңы сабак
          </AppButton>
        </div>
      </AppCard>

      <div className="px-4 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <AppCard className="p-4">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                <Flame className="w-5 h-5 text-accent" strokeWidth={2.5} />
              </div>
              <div className="text-2xl font-bold text-foreground">12</div>
              <div className="text-xs text-muted-foreground text-center mt-1">Күн</div>
            </div>
          </AppCard>

          <AppCard className="p-4">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                <Book className="w-5 h-5 text-primary" strokeWidth={2.5} />
              </div>
              <div className="text-2xl font-bold text-foreground">347</div>
              <div className="text-xs text-muted-foreground text-center mt-1">Сөздөр</div>
            </div>
          </AppCard>

          <AppCard className="p-4">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#388E3C]/10 flex items-center justify-center mb-2">
                <Target className="w-5 h-5 text-[#388E3C]" strokeWidth={2.5} />
              </div>
              <div className="text-2xl font-bold text-foreground">89%</div>
              <div className="text-xs text-muted-foreground text-center mt-1">Тактык</div>
            </div>
          </AppCard>
        </div>
      </div>

      <div className="px-4 mb-6">
        <AppButton fullWidth onClick={() => onNavigate('lesson')}>
          Улантуу
        </AppButton>
      </div>

      <div className="px-4 mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Активдүү темалар
        </h2>
        <div className="space-y-3">
          <AppCard className="p-4" onClick={() => onNavigate('categories')}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-[16px] bg-gradient-to-br from-primary to-[#F7C15C] flex items-center justify-center flex-shrink-0">
                <Book className="w-6 h-6 text-foreground" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Саламдашуу жана таанышуу</h3>
                <p className="text-sm text-muted-foreground">3/8 сабактар</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            </div>
          </AppCard>

          <AppCard className="p-4" onClick={() => onNavigate('categories')}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-[16px] bg-gradient-to-br from-accent to-[#B71C1C] flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Күнүмдүк сүйлөшүү</h3>
                <p className="text-sm text-muted-foreground">2/6 сабактар</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            </div>
          </AppCard>

          <AppCard className="p-4" onClick={() => onNavigate('categories')}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-[16px] bg-gradient-to-br from-[#1976D2] to-[#1565C0] flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Саякат жана багыт</h3>
                <p className="text-sm text-muted-foreground">1/5 сабактар</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            </div>
          </AppCard>
        </div>
      </div>

      <div className="px-4">
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Тез шилтемелер
        </h2>
        <div className="grid grid-cols-3 gap-3">
          <AppCard className="p-4 text-center" onClick={() => onNavigate('quiz')}>
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-2">
              <Zap className="w-5 h-5 text-accent" strokeWidth={2.5} />
            </div>
            <p className="text-sm font-medium text-foreground">Экспресс-квиз</p>
          </AppCard>

          <AppCard className="p-4 text-center" onClick={() => onNavigate('flashcards')}>
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
              <Book className="w-5 h-5 text-primary" strokeWidth={2.5} />
            </div>
            <p className="text-sm font-medium text-foreground">Карточкалар</p>
          </AppCard>

          <AppCard className="p-4 text-center">
            <div className="w-10 h-10 rounded-full bg-[#388E3C]/10 flex items-center justify-center mx-auto mb-2">
              <Award className="w-5 h-5 text-[#388E3C]" strokeWidth={2.5} />
            </div>
            <p className="text-sm font-medium text-foreground">Лидерборд</p>
          </AppCard>
        </div>
      </div>
    </div>
  );
}
