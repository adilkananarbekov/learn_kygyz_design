import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { AppButton } from '../AppButton';

interface Question {
  id: number;
  question: string;
  answers: { letter: string; text: string; correct: boolean }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: 'Кыргызча "саламатсызбы" деген сөз кантип которулат?',
    answers: [
      { letter: 'A', text: 'Goodbye', correct: false },
      { letter: 'B', text: 'Hello', correct: true },
      { letter: 'C', text: 'Thank you', correct: false },
      { letter: 'D', text: 'Please', correct: false },
    ],
  },
  {
    id: 2,
    question: 'What does "рахмат" mean in English?',
    answers: [
      { letter: 'A', text: 'Hello', correct: false },
      { letter: 'B', text: 'Goodbye', correct: false },
      { letter: 'C', text: 'Thank you', correct: true },
      { letter: 'D', text: 'Sorry', correct: false },
    ],
  },
  {
    id: 3,
    question: '"How are you?" деген сүйлөмдү кыргызчага которуңуз:',
    answers: [
      { letter: 'A', text: 'Кайдансыз?', correct: false },
      { letter: 'B', text: 'Кандайсыз?', correct: true },
      { letter: 'C', text: 'Кимсиз?', correct: false },
      { letter: 'D', text: 'Качансыз?', correct: false },
    ],
  },
];

export function QuizScreen() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswerClick = (letter: string) => {
    if (!showResult) {
      setSelectedAnswer(letter);
    }
  };

  const handleCheck = () => {
    if (selectedAnswer) {
      const answer = question.answers.find((a) => a.letter === selectedAnswer);
      if (answer?.correct) {
        setScore(score + 1);
      }
      setShowResult(true);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      alert(`Бүттү! Упай: ${score + 1} / ${questions.length}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-accent px-4">
      <div className="pt-6 mb-8">
        <div className="flex items-center justify-between text-white mb-3">
          <span className="font-medium">
            Суроо {currentQuestion + 1} / {questions.length}
          </span>
          <span className="font-semibold">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mb-8">
        <h1 className="text-white text-[26px] font-bold leading-tight">
          {question.question}
        </h1>
      </div>

      <div className="space-y-3 mb-8">
        {question.answers.map((answer) => {
          const isSelected = selectedAnswer === answer.letter;
          const isCorrect = answer.correct;
          const showCorrect = showResult && isCorrect;
          const showIncorrect = showResult && isSelected && !isCorrect;

          return (
            <button
              key={answer.letter}
              onClick={() => handleAnswerClick(answer.letter)}
              disabled={showResult}
              className={`
                w-full p-5 rounded-[20px] flex items-center gap-4 transition-all text-left
                ${!showResult && 'bg-white hover:bg-white/95 active:scale-[0.98]'}
                ${showCorrect && 'bg-[#388E3C] text-white'}
                ${showIncorrect && 'bg-accent text-white'}
                ${!showResult && isSelected && 'ring-4 ring-white/50'}
                ${showResult && !isCorrect && !isSelected && 'bg-white/40'}
                ${showResult && 'cursor-default'}
              `}
            >
              <div
                className={`
                  w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0
                  ${!showResult && 'bg-muted text-foreground'}
                  ${showCorrect && 'bg-white/20 text-white'}
                  ${showIncorrect && 'bg-white/20 text-white'}
                  ${showResult && !isCorrect && !isSelected && 'bg-muted-foreground/20 text-muted-foreground'}
                `}
              >
                {showCorrect && <Check className="w-6 h-6" strokeWidth={2.5} />}
                {showIncorrect && <X className="w-6 h-6" strokeWidth={2.5} />}
                {!showResult && answer.letter}
                {showResult && !isCorrect && !isSelected && answer.letter}
              </div>

              <span
                className={`
                  flex-1 font-medium
                  ${!showResult && 'text-foreground'}
                  ${(showCorrect || showIncorrect) && 'text-white'}
                  ${showResult && !isCorrect && !isSelected && 'text-muted-foreground'}
                `}
              >
                {answer.text}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pb-6">
        {!showResult ? (
          <AppButton
            variant="accent"
            fullWidth
            size="lg"
            onClick={handleCheck}
            disabled={!selectedAnswer}
          >
            Текшерүү
          </AppButton>
        ) : (
          <AppButton
            variant="accent"
            fullWidth
            size="lg"
            onClick={handleNext}
          >
            {currentQuestion < questions.length - 1 ? 'Кийинки' : 'Бүтүрүү'}
          </AppButton>
        )}
      </div>
    </div>
  );
}
