import { TrendingUp, Award, Flame, Target } from 'lucide-react';
import { AppCard } from '../AppCard';
import { Chip } from '../Chip';

export function ProgressScreen() {
  const weeklyData = [
    { day: 'Дш', minutes: 15, target: 20 },
    { day: 'Шш', minutes: 25, target: 20 },
    { day: 'Шр', minutes: 18, target: 20 },
    { day: 'Бш', minutes: 30, target: 20 },
    { day: 'Жм', minutes: 22, target: 20 },
    { day: 'Иш', minutes: 20, target: 20 },
    { day: 'Жк', minutes: 12, target: 20 },
  ];

  const achievements = [
    {
      id: 1,
      title: '7 күн',
      description: '7 күн катар',
      icon: Flame,
      color: 'from-accent to-[#B71C1C]',
      completed: true,
    },
    {
      id: 2,
      title: '100 сөз',
      description: '100 сөз үйрөндү',
      icon: Target,
      color: 'from-primary to-[#F7C15C]',
      completed: true,
    },
    {
      id: 3,
      title: 'Биринчи сабак',
      description: 'Биринчи сабакты аяктады',
      icon: Award,
      color: 'from-[#1976D2] to-[#1565C0]',
      completed: true,
    },
    {
      id: 4,
      title: '30 күн',
      description: '30 күн катар',
      icon: Flame,
      color: 'from-muted to-muted-foreground',
      completed: false,
    },
  ];

  const maxMinutes = Math.max(...weeklyData.map((d) => d.minutes), 20);

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6">
        <h1 className="text-[28px] font-bold text-foreground mb-2">
          Прогресс
        </h1>
        <p className="text-muted-foreground">
          Сиздин ийгилик жолуңуз
        </p>
      </div>

      <div className="px-4 mb-6">
        <AppCard gradient className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-white text-2xl font-bold mb-1">12 күн</h2>
              <p className="text-white/80 text-sm">Учурдагы серия</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <Flame className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="text-white text-xl font-bold">347</div>
              <div className="text-white/70 text-xs">Сөздөр</div>
            </div>
            <div>
              <div className="text-white text-xl font-bold">23</div>
              <div className="text-white/70 text-xs">Сабактар</div>
            </div>
            <div>
              <div className="text-white text-xl font-bold">89%</div>
              <div className="text-white/70 text-xs">Тактык</div>
            </div>
          </div>
        </AppCard>
      </div>

      <div className="px-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">
            Жумалык активдүүлүк
          </h2>
          <Chip variant="success">Максат: 20 мүн</Chip>
        </div>
        <AppCard className="p-5">
          <div className="flex items-end justify-between gap-2 h-40">
            {weeklyData.map((data, index) => {
              const height = (data.minutes / maxMinutes) * 100;
              const isToday = index === weeklyData.length - 1;
              const metGoal = data.minutes >= data.target;

              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col justify-end flex-1">
                    <div
                      className={`
                        w-full rounded-t-[8px] transition-all
                        ${metGoal 
                          ? 'bg-gradient-to-t from-[#388E3C] to-[#4CAF50]' 
                          : 'bg-gradient-to-t from-primary to-[#F7C15C]'}
                        ${isToday ? 'opacity-100' : 'opacity-80'}
                      `}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <div className={`text-xs font-medium ${isToday ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {data.day}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Бул жумада жалпы:</span>
              <span className="font-semibold text-foreground">
                {weeklyData.reduce((sum, d) => sum + d.minutes, 0)} мүнөт
              </span>
            </div>
          </div>
        </AppCard>
      </div>

      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">
            Жетишкендиктер
          </h2>
          <TrendingUp className="w-5 h-5 text-muted-foreground" strokeWidth={2} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <AppCard
                key={achievement.id}
                className={`p-4 text-center ${!achievement.completed ? 'opacity-50' : ''}`}
              >
                <div
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${achievement.color} flex items-center justify-center mx-auto mb-3`}
                >
                  <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">
                  {achievement.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {achievement.description}
                </p>
              </AppCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
