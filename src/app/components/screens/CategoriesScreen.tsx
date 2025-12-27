import { Lock, Check } from 'lucide-react';
import { AppCard } from '../AppCard';
import { Chip } from '../Chip';

export function CategoriesScreen() {
  const lessons = [
    {
      id: 1,
      index: '01',
      title: 'Алфавит жана үндөр',
      subtitle: 'Негиздерди үйрөнүү',
      status: 'completed',
      progress: 100,
      remaining: 0,
    },
    {
      id: 2,
      index: '02',
      title: 'Саламдашуу',
      subtitle: 'Таанышуу жана саламдашуу',
      status: 'active',
      progress: 65,
      remaining: 3,
    },
    {
      id: 3,
      index: '03',
      title: 'Сандар жана күндөр',
      subtitle: 'Санап үйрөнүү',
      status: 'ready',
      progress: 0,
      remaining: 8,
    },
    {
      id: 4,
      index: '04',
      title: 'Тамак-аш',
      subtitle: 'Жемиштер жана тамак аттары',
      status: 'locked',
      progress: 0,
      remaining: 10,
    },
    {
      id: 5,
      index: '05',
      title: 'Үй-бүлө',
      subtitle: 'Үй-бүлө мүчөлөрү',
      status: 'locked',
      progress: 0,
      remaining: 7,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6">
        <Chip variant="primary" className="mb-3">
          1-деңгээл
        </Chip>
        <h1 className="text-[28px] font-bold text-foreground mb-2">
          Башталгыч сабактар
        </h1>
        <p className="text-muted-foreground">
          Кыргыз тилинин негиздерин үйрөнүңүз
        </p>
      </div>

      <div className="px-4 space-y-4">
        {lessons.map((lesson) => {
          const isLocked = lesson.status === 'locked';
          const isCompleted = lesson.status === 'completed';
          const isActive = lesson.status === 'active';

          return (
            <AppCard
              key={lesson.id}
              className={`p-5 ${isLocked ? 'opacity-50' : ''}`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`
                    w-12 h-12 rounded-[14px] flex items-center justify-center font-bold text-lg flex-shrink-0
                    ${isCompleted ? 'bg-[#388E3C] text-white' : ''}
                    ${isActive ? 'bg-primary text-primary-foreground' : ''}
                    ${lesson.status === 'ready' ? 'bg-muted text-muted-foreground' : ''}
                    ${isLocked ? 'bg-muted text-muted-foreground' : ''}
                  `}
                >
                  {isCompleted ? (
                    <Check className="w-6 h-6" strokeWidth={2.5} />
                  ) : isLocked ? (
                    <Lock className="w-6 h-6" strokeWidth={2} />
                  ) : (
                    lesson.index
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {lesson.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {lesson.subtitle}
                      </p>
                    </div>
                    {!isLocked && lesson.remaining > 0 && (
                      <Chip variant="accent" className="ml-2">
                        {lesson.remaining}
                      </Chip>
                    )}
                  </div>

                  <div className="mt-3">
                    {isCompleted && (
                      <div className="flex items-center gap-2 text-[#388E3C] text-sm font-medium">
                        <Check className="w-4 h-4" strokeWidth={2.5} />
                        <span>Аяктады</span>
                      </div>
                    )}
                    {isActive && (
                      <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Прогресс</span>
                          <span className="font-semibold text-foreground">
                            {lesson.progress}%
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-[#F7C15C] rounded-full transition-all"
                            style={{ width: `${lesson.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                    {lesson.status === 'ready' && (
                      <div className="flex items-center gap-2 text-primary text-sm font-medium">
                        <span>Даяр</span>
                      </div>
                    )}
                    {isLocked && (
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <Lock className="w-4 h-4" strokeWidth={2} />
                        <span>Мурунку сабакты аяктаңыз</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </AppCard>
          );
        })}
      </div>
    </div>
  );
}
