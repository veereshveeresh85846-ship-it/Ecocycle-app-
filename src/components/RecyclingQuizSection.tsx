import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/ecoData';

export function RecyclingQuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;

  const totalScore = QUIZ_QUESTIONS.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent || isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setIsSubmitted(false);
  };

  const percentage = Math.round((totalScore / QUIZ_QUESTIONS.length) * 100);
  const performanceMessage =
    percentage >= 85
      ? 'Circular Engineering Specialist — Excellent mastery of waste segregation and recovery mechanics.'
      : percentage >= 60
      ? 'Eco-Aware Practitioner — Solid foundation; review hazardous and polymer codes for 100%.'
      : 'Getting Started — Explore the Segregation and Process sections above, then retake the quiz.';

  return (
    <section id="quiz" className="py-16 sm:py-24 bg-[#F1F6F3] border-y border-[#0B2B1E]/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-semibold text-[#15803D] mb-2">
            07. Knowledge Assessment
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2B1E] tracking-tight mb-3">
            Interactive recycling &amp; sustainability quiz
          </h2>
          <p className="text-base text-[#133A29]/80 leading-relaxed">
            Test your knowledge across 8 multiple-choice questions covering bin color rules, MRF
            engineering, and environmental impact.
          </p>
        </div>

        {!isSubmitted ? (
          <div className="bg-white rounded-2xl border border-[#0B2B1E]/10 p-6 sm:p-10">
            {/* Progress Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-[#0B2B1E]/10">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#133A29]/75">
                <span className="font-mono text-[#0B2B1E] font-semibold">
                  Question {currentIndex + 1} / {QUIZ_QUESTIONS.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.topic}</span>
              </div>

              <div className="text-sm font-mono text-[#0B2B1E] tabular-nums">
                Current Score:{' '}
                <span className="font-semibold text-[#15803D]">{totalScore}</span> /{' '}
                {Object.keys(selectedAnswers).length}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-[#E2ECE5] overflow-hidden mb-8">
              <div
                className="h-full bg-[#15803D] transition-all duration-300"
                style={{
                  width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#0B2B1E] leading-snug mb-6">
              {currentQuestion.question}
            </h3>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = chosenOption === idx;
                const isRight = currentQuestion.correctIndex === idx;
                let styleClass =
                  'bg-[#FAFDFB] border-[#0B2B1E]/15 hover:border-[#15803D] hover:bg-[#ECFDF5]/50 text-[#0B2B1E]';

                if (hasAnsweredCurrent) {
                  if (isRight) {
                    styleClass =
                      'bg-[#ECFDF5] border-[#15803D] ring-1 ring-[#15803D] text-[#0B2B1E]';
                  } else if (isSelected) {
                    styleClass =
                      'bg-[#FEF2F2] border-[#DC2626] ring-1 ring-[#DC2626] text-[#0B2B1E]';
                  } else {
                    styleClass = 'bg-[#FAFDFB] border-[#0B2B1E]/10 text-[#133A29]/55';
                  }
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={hasAnsweredCurrent}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left px-5 py-4 min-h-[48px] rounded-xl border text-sm sm:text-base font-medium transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer disabled:cursor-default ${styleClass}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#0B2B1E]/5 text-[#0B2B1E] shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </span>

                    {hasAnsweredCurrent && isRight && (
                      <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" aria-label="Correct answer" />
                    )}
                    {hasAnsweredCurrent && isSelected && !isRight && (
                      <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" aria-label="Incorrect answer" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback & Next */}
            {hasAnsweredCurrent && (
              <div className="pt-5 border-t border-[#0B2B1E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#0B2B1E] flex items-center gap-2">
                    {chosenOption === currentQuestion.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                        Correct Answer
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                        Incorrect — Correct answer is {String.fromCharCode(65 + currentQuestion.correctIndex)}
                      </>
                    )}
                  </p>
                  <p className="text-sm text-[#133A29]/80 leading-relaxed max-w-2xl">
                    {currentQuestion.explanation}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#15803D] hover:bg-[#0B2B1E] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {currentIndex < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'View Final Results'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Results View */
          <div className="bg-white rounded-2xl border border-[#0B2B1E]/10 p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-8 border-b border-[#0B2B1E]/10">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] text-[#15803D] flex items-center justify-center shrink-0">
                  <Award className="w-7 h-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#15803D] mb-1">Quiz Completed</p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0B2B1E]">
                    You scored{' '}
                    <span className="font-mono tabular-nums text-[#15803D]">
                      {totalScore}/{QUIZ_QUESTIONS.length}
                    </span>{' '}
                    ({percentage}%)
                  </h3>
                  <p className="text-sm text-[#133A29]/80 mt-1.5 max-w-xl">
                    {performanceMessage}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#0B2B1E] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Retake Quiz
              </button>
            </div>

            {/* Question-by-Question Review */}
            <h4 className="text-sm font-semibold text-[#0B2B1E] mb-4">Answer Review</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {QUIZ_QUESTIONS.map((q, i) => {
                const userAns = selectedAnswers[q.id];
                const isRight = userAns === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-xl border ${
                      isRight
                        ? 'bg-[#ECFDF5]/60 border-[#15803D]/25'
                        : 'bg-[#FEF2F2]/60 border-[#DC2626]/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-mono text-[#133A29]/70">
                        Q{i + 1} · {q.topic}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold">
                        {isRight ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                            <span className="text-[#15803D]">Correct</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                            <span className="text-[#DC2626]">Incorrect</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#0B2B1E] mb-1.5">{q.question}</p>
                    <p className="text-xs text-[#133A29]/80">
                      <strong className="font-semibold">Answer: </strong>
                      {q.options[q.correctIndex]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
