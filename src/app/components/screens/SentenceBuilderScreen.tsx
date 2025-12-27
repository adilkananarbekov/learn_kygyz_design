import { useState } from 'react';
import { RotateCcw, Check, X } from 'lucide-react';
import { AppCard } from '../AppCard';
import { AppButton } from '../AppButton';
import { Chip } from '../Chip';

interface WordChip {
  id: string;
  word: string;
  kyrgyz?: string;
}

export function SentenceBuilderScreen() {
  const [currentSentence, setCurrentSentence] = useState(3);
  const totalSentences = 10;
  const progress = (currentSentence / totalSentences) * 100;

  const [selectedWords, setSelectedWords] = useState<WordChip[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const wordBank: WordChip[] = [
    { id: '1', word: 'Саламатсызбы', kyrgyz: 'Hello' },
    { id: '2', word: 'менин', kyrgyz: 'my' },
    { id: '3', word: 'атым', kyrgyz: 'name' },
    { id: '4', word: 'Айгүл', kyrgyz: 'Aigul' },
  ];

  const correctSentence = ['Саламатсызбы', 'менин', 'атым', 'Айгүл'];
  const promptSentence = 'Hello, my name is Aigul';

  const handleWordClick = (word: WordChip) => {
    if (!selectedWords.find((w) => w.id === word.id)) {
      setSelectedWords([...selectedWords, word]);
    }
  };

  const handleRemoveWord = (id: string) => {
    setSelectedWords(selectedWords.filter((w) => w.id !== id));
  };

  const handleCheck = () => {
    const userSentence = selectedWords.map((w) => w.word);
    const correct = JSON.stringify(userSentence) === JSON.stringify(correctSentence);
    setIsCorrect(correct);
    setShowResult(true);
  };

  const handleReset = () => {
    setSelectedWords([]);
    setShowResult(false);
    setIsCorrect(false);
  };

  const handleNext = () => {
    setCurrentSentence(currentSentence + 1);
    handleReset();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6">
        <h1 className="text-[28px] font-bold text-foreground mb-2">
          Сүйлөм түзүү
        </h1>
        <p className="text-muted-foreground">
          Туура тартипте сөздөрдү жайгаштырыңыз
        </p>
      </div>

      <div className="px-4 mb-6">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">
            Сүйлөм {currentSentence} / {totalSentences}
          </span>
          <span className="font-semibold text-foreground">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-[#F7C15C] rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="px-4 mb-6">
        <AppCard className="p-5">
          <p className="text-sm text-muted-foreground mb-3">Котормосу:</p>
          <div className="flex flex-wrap gap-2">
            <Chip variant="accent">{promptSentence.split(' ')[0]}</Chip>
            {promptSentence.split(' ').slice(1).map((word, index) => (
              <Chip key={index} variant={index === 2 ? 'primary' : 'default'}>
                {word}
              </Chip>
            ))}
          </div>
        </AppCard>
      </div>

      <div className="px-4 mb-6">
        <h3 className="font-semibold text-foreground mb-3">Сиздин сүйлөмүңүз:</h3>
        <AppCard className="p-5 min-h-[80px]">
          {selectedWords.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {selectedWords.map((word) => (
                <Chip
                  key={word.id}
                  variant="primary"
                  onRemove={() => handleRemoveWord(word.id)}
                >
                  {word.word}
                </Chip>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center">
              Сөздөрдү тандаңыз...
            </p>
          )}
        </AppCard>
      </div>

      <div className="px-4 mb-6">
        <h3 className="font-semibold text-foreground mb-3">Сөздөр банкы:</h3>
        <div className="flex flex-wrap gap-2">
          {wordBank.map((word) => {
            const isUsed = selectedWords.find((w) => w.id === word.id);
            return (
              <Chip
                key={word.id}
                variant="default"
                onClick={!isUsed ? () => handleWordClick(word) : undefined}
                className={isUsed ? 'opacity-30 cursor-not-allowed' : ''}
              >
                {word.word}
              </Chip>
            );
          })}
        </div>
      </div>

      {showResult && (
        <div className="px-4 mb-6">
          <AppCard
            className={`p-5 ${
              isCorrect
                ? 'bg-[#388E3C]/10 border-[#388E3C]/30'
                : 'bg-accent/10 border-accent/30'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isCorrect ? 'bg-[#388E3C]/20' : 'bg-accent/20'
                }`}
              >
                {isCorrect ? (
                  <Check className="w-5 h-5 text-[#388E3C]" strokeWidth={2.5} />
                ) : (
                  <X className="w-5 h-5 text-accent" strokeWidth={2.5} />
                )}
              </div>
              <div className="flex-1">
                <h3
                  className={`font-semibold mb-1 ${
                    isCorrect ? 'text-[#388E3C]' : 'text-accent'
                  }`}
                >
                  {isCorrect ? 'Туура!' : 'Туура эмес'}
                </h3>
                <p className="text-sm text-foreground mb-2">
                  Туура жооп: {correctSentence.join(' ')}
                </p>
                {isCorrect && (
                  <p className="text-sm text-muted-foreground">
                    Абдан жакшы! Улантып көрөлү.
                  </p>
                )}
              </div>
            </div>
          </AppCard>
        </div>
      )}

      <div className="px-4">
        <div className="flex gap-3">
          <AppButton
            variant="outlined"
            onClick={handleReset}
            className="flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" strokeWidth={2.5} />
            <span>Кайра</span>
          </AppButton>
          {showResult && isCorrect ? (
            <AppButton fullWidth onClick={handleNext}>
              Кийинки
            </AppButton>
          ) : (
            <AppButton
              fullWidth
              onClick={handleCheck}
              disabled={selectedWords.length === 0}
            >
              Текшерүү
            </AppButton>
          )}
        </div>
      </div>
    </div>
  );
}
