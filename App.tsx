import React, { useState, useCallback, useMemo } from 'react';
import { quizQuestions } from './data/quizData';
import type { UserAnswer } from './types';
import { calculateTotalScore } from './utils/scoring';
import WelcomeScreen from './components/WelcomeScreen';
import QuestionDisplay from './components/QuestionDisplay';
import ResultsScreen from './components/ResultsScreen';
import { ArrowLeft, ArrowRight, Home, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [quizState, setQuizState] = useState<'welcome' | 'active' | 'results'>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>(
    () => new Array(quizQuestions.length).fill(null)
  );
  const [studentName, setStudentName] = useState<string>('');
  const [studentLastName, setStudentLastName] = useState<string>('');

  const totalPoints = useMemo(
    () => quizQuestions.reduce((acc, q) => acc + q.points, 0),
    []
  );

  const scoreSummary = useMemo(
    () => calculateTotalScore(quizQuestions, userAnswers),
    [userAnswers]
  );

  const handleStartQuiz = useCallback((name: string, lastName: string) => {
    setStudentName(name);
    setStudentLastName(lastName);
    setCurrentQuestionIndex(0);
    setUserAnswers(new Array(quizQuestions.length).fill(null));
    setQuizState('active');
  }, []);

  const handleRestartQuiz = useCallback(() => {
    setCurrentQuestionIndex(0);
    setUserAnswers(new Array(quizQuestions.length).fill(null));
    setStudentName('');
    setStudentLastName('');
    setQuizState('welcome');
  }, []);

  const handleAnswerSubmit = useCallback(
    (answer: UserAnswer, advanceToNext: boolean) => {
      setUserAnswers((prev) => {
        const next = [...prev];
        next[currentQuestionIndex] = answer;
        return next;
      });

      if (advanceToNext) {
        if (currentQuestionIndex < quizQuestions.length - 1) {
          setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
        } else {
          setQuizState('results');
        }
      }
    },
    [currentQuestionIndex]
  );

  const handlePrevQuestion = useCallback(() => {
    if (quizState === 'active' && currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  }, [quizState, currentQuestionIndex]);

  const handleSkipNextQuestion = useCallback(() => {
    if (quizState === 'active' && currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  }, [quizState, currentQuestionIndex]);

  const answeredCount = useMemo(
    () => userAnswers.filter((ans) => ans !== null).length,
    [userAnswers]
  );

  const progressPercent =
    quizState === 'active'
      ? Math.round(((currentQuestionIndex + 1) / quizQuestions.length) * 100)
      : quizState === 'results'
        ? 100
        : 0;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-gradient-to-br from-[#0B132B] via-[#13223F] to-[#1C3554] text-slate-900">
      {/* Subtle Top Progress Header during active quiz */}
      {quizState === 'active' && (
        <header className="sticky top-0 z-20 bg-[#0B132B]/90 backdrop-blur-md border-b border-white/10 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-serif text-sm sm:text-base font-semibold truncate">
                El Ministerio de la Diaconía
              </span>
              <span className="hidden md:inline text-slate-400 text-xs">·</span>
              <span className="hidden md:inline text-slate-300 text-xs truncate">
                {studentName} {studentLastName}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0 text-xs sm:text-sm font-mono tabular-nums text-slate-200">
              <span>
                Pregunta <strong className="text-amber-300">{currentQuestionIndex + 1}</strong> / {quizQuestions.length}
              </span>
              <span className="hidden sm:inline text-slate-500">·</span>
              <span className="hidden sm:inline text-slate-300">
                {answeredCount} respondidas
              </span>
            </div>
          </div>

          {/* Continuous sleek progress rail */}
          <div className="h-1 w-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-teal-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </header>
      )}

      {/* Main Content Stage */}
      <main className="flex-grow flex items-center justify-center p-3 sm:p-6 md:p-8">
        <div className="w-full max-w-5xl my-auto">
          {quizState === 'welcome' && (
            <WelcomeScreen
              onStart={handleStartQuiz}
              totalQuestions={quizQuestions.length}
              totalPoints={totalPoints}
            />
          )}

          {quizState === 'active' && (
            <QuestionDisplay
              key={quizQuestions[currentQuestionIndex].id}
              question={quizQuestions[currentQuestionIndex]}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={quizQuestions.length}
              initialAnswer={userAnswers[currentQuestionIndex]}
              onSaveAnswer={(ans) => handleAnswerSubmit(ans, false)}
              onNext={(ans) => handleAnswerSubmit(ans, true)}
            />
          )}

          {quizState === 'results' && (
            <ResultsScreen
              studentName={studentName}
              studentLastName={studentLastName}
              score={scoreSummary.earned}
              totalPoints={scoreSummary.total}
              percentage={scoreSummary.percentage}
              onRestart={handleRestartQuiz}
              questions={quizQuestions}
              userAnswers={userAnswers}
            />
          )}
        </div>
      </main>

      {/* Refined Bottom Navigation Bar */}
      <footer className="bg-[#080F22]/95 border-t border-white/10 text-slate-300 px-4 sm:px-6 py-3 shrink-0">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 truncate">
            <span className="font-serif font-semibold text-white">
              Examen · El Ministerio de la Diaconía
            </span>
            <span className="hidden sm:inline text-slate-500">·</span>
            <span className="hidden sm:inline text-slate-400">
              Capítulos 1 al 8
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRestartQuiz}
              title="Volver al inicio"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4" />
            </button>

            {quizState === 'active' && (
              <>
                <button
                  type="button"
                  onClick={handlePrevQuestion}
                  disabled={currentQuestionIndex === 0}
                  title="Pregunta anterior"
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 text-slate-200 hover:text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>
                <button
                  type="button"
                  onClick={handleSkipNextQuestion}
                  disabled={currentQuestionIndex === quizQuestions.length - 1}
                  title="Ir a la siguiente pregunta"
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 text-slate-200 hover:text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span className="hidden sm:inline">Siguiente</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;