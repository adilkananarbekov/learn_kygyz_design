import { ArrowLeft, Clock, Star, Sparkles, CheckCircle2 } from 'lucide-react';

interface LessonOverviewProps {
  onBack: () => void;
  onBegin: () => void;
}

export function LessonOverview({ onBack, onBegin }: LessonOverviewProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF3DB] via-[#FDF6E8] to-[#F9E8E0]">
      <div className="bg-background/85 backdrop-blur border-b border-border shadow-sm">
        <div className="px-6 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" strokeWidth={2.5} />
          </button>
          <h2 className="text-foreground font-semibold">Сабак тууралуу</h2>
        </div>
      </div>

      <div className="px-6 py-8">
        <div className="bg-card rounded-3xl shadow-xl shadow-black/5 p-8 border border-border mb-6 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary to-[#F7C15C] rounded-full opacity-20 blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-accent to-[#B71C1C] rounded-full opacity-15 blur-2xl" />

          <div className="relative">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-lg">
              <Sparkles className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>

            <h1 className="text-3xl font-bold text-foreground mb-3">
              Саякат үчүн кеңири сүйлөмдөр
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Багыт сурап-билүү, тамак заказ кылуу жана жаңы достор менен сүйлөшүү үчүн негизги сөз айкаштарын үйрөнөбүз.
            </p>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm font-semibold text-foreground mb-3">Практика кылынуучу көндүмдөр</p>
          <div className="flex flex-wrap gap-2">
            <span className="px-4 py-2 bg-primary/15 text-foreground rounded-xl text-sm font-semibold border border-primary/20">
              Сүйлөө
            </span>
            <span className="px-4 py-2 bg-[#1976D2]/10 text-[#1976D2] rounded-xl text-sm font-semibold border border-[#1976D2]/20">
              Угуу
            </span>
            <span className="px-4 py-2 bg-accent/10 text-accent rounded-xl text-sm font-semibold border border-accent/20">
              Сөздүк
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-card rounded-2xl p-4 shadow-md border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-primary" fill="currentColor" strokeWidth={2} />
              <p className="text-xs text-muted-foreground">Кыйынчылык</p>
            </div>
            <p className="font-semibold text-foreground">Орточо</p>
          </div>

          <div className="bg-card rounded-2xl p-4 shadow-md border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-accent" strokeWidth={2.5} />
              <p className="text-xs text-muted-foreground">Убакыт</p>
            </div>
            <p className="font-semibold text-foreground">15 мүнөт</p>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-md border border-border mb-8">
          <h3 className="font-semibold text-foreground mb-4">Эмне үйрөнөсүз</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" strokeWidth={2.5} />
              <p className="text-sm text-foreground">
                Ар кандай кырдаалда саламдашуу жана таанышуу
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" strokeWidth={2.5} />
              <p className="text-sm text-foreground">
                Багыт сурап, жоопту түшүнүү
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" strokeWidth={2.5} />
              <p className="text-sm text-foreground">
                Ресторанда ишенимдүү заказ берүү
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" strokeWidth={2.5} />
              <p className="text-sm text-foreground">
                Жолдо жардам сураган учурда сүйлөшүү
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={onBegin}
          className="w-full bg-gradient-to-r from-primary to-[#F7C15C] hover:from-[#E3A235] hover:to-[#E9B24F] text-foreground rounded-2xl py-5 shadow-xl shadow-black/10 font-semibold text-lg transition-all duration-200 hover:shadow-2xl active:scale-[0.98] mb-4"
        >
          Сабакты баштоо
        </button>

        <p className="text-center text-sm text-muted-foreground">
          Жакшы темп менен келе жатасыз!
        </p>
      </div>
    </div>
  );
}
