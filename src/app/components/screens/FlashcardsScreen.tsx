import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { AppCard } from '../AppCard';
import { AppButton } from '../AppButton';

const flashcards = [
  {
    id: 1,
    word: 'Саламатсызбы',
    transcription: '[salamatsyzby]',
    translation: 'Hello',
    example: 'Саламатсызбы, кандайсыз?',
    exampleTranslation: 'Hello, how are you?',
  },
  {
    id: 2,
    word: 'Рахмат',
    transcription: '[rahmat]',
    translation: 'Thank you',
    example: 'Рахмат, абдан жакшы.',
    exampleTranslation: 'Thank you, very good.',
  },
  {
    id: 3,
    word: 'Кош болуңуз',
    transcription: '[kosh bolunuz]',
    translation: 'Goodbye',
    example: 'Кош болуңуз, кийинки жолугушканча!',
    exampleTranslation: 'Goodbye, see you next time!',
  },
];

export function FlashcardsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);

  const currentCard = flashcards[currentIndex];

  const handleNext = () => {
    setShowTranslation(false);
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handleDifficult = () => {
    handleNext();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-[28px] font-bold text-foreground">
            Карточкалар
          </h1>
          <div className="text-muted-foreground font-medium">
            {currentIndex + 1} / {flashcards.length}
          </div>
        </div>
        <p className="text-muted-foreground">
          Басып, котормосун көрүңүз
        </p>
      </div>

      <div className="px-4 mb-8">
        <AppCard
          gradient
          className="p-8 min-h-[320px] flex flex-col justify-between cursor-pointer active:scale-[0.98] transition-transform"
          onClick={() => setShowTranslation(!showTranslation)}
        >
          <div className="flex justify-end">
            <button
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <Volume2 className="w-5 h-5 text-white" strokeWidth={2.5} />
            </button>
          </div>

          <div className="text-center">
            <div className="text-white text-[32px] font-bold mb-2">
              {currentCard.word}
            </div>
            {showTranslation && (
              <div className="text-white/90 text-sm mb-1">
                {currentCard.transcription}
              </div>
            )}
          </div>

          {showTranslation && (
            <div className="bg-white/20 backdrop-blur-sm rounded-[20px] p-5 border border-white/30">
              <div className="text-white text-xl font-semibold mb-3">
                {currentCard.translation}
              </div>
              <div className="space-y-2">
                <div className="text-white/90 text-sm">
                  {currentCard.example}
                </div>
                <div className="text-white/70 text-sm italic">
                  {currentCard.exampleTranslation}
                </div>
              </div>
            </div>
          )}

          {!showTranslation && (
            <div className="text-center text-white/60 text-sm">
              Басып, котормосун көрүңүз
            </div>
          )}
        </AppCard>
      </div>

      <div className="flex justify-center gap-2 mb-6">
        {flashcards.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'w-8 bg-primary'
                : 'w-2 bg-muted-foreground/30'
            }`}
          />
        ))}
      </div>

      <div className="px-4">
        <div className="flex gap-3">
          <AppButton variant="outlined" fullWidth onClick={handleDifficult}>
            Кыйын болду
          </AppButton>
          <AppButton variant="success" fullWidth onClick={handleNext}>
            Түшүндүм
          </AppButton>
        </div>
      </div>
    </div>
  );
}
