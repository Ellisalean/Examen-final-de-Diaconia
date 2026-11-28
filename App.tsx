import React, { useState, useCallback, useMemo } from 'react';
import { quizQuestions } from './data/quizData';
import type { UserAnswer } from './types';
import { calculateTotalScore } from './utils/scoring';
import WelcomeScreen from './components/WelcomeScreen';
import QuestionDisplay from './components/QuestionDisplay';
import ResultsScreen from './components/ResultsScreen';
import { ArrowLeft, ArrowRight, Home, BookOpen } from 'lucide-react';

const MAX_ATTEMPTS = 2;

const App: React.FC = () => {
  const [quizState, setQuizState] = useState<'welcome' | 'active' | 'results'>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>(
    () => new Array(quizQuestions.length).fill(null)
  );
  const [studentName, setStudentName] = useState<string>('');
  const [studentLastName, setStudentLastName] = useState<string>('');
  const [attemptNumber, setAttemptNumber] = useState<number>(1);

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

  const handleStartSecondAttempt = useCallback(() => {
    if (attemptNumber >= MAX_ATTEMPTS) return;
    setAttemptNumber((prev) => prev + 1);
    setCurrentQuestionIndex(0);
    setUserAnswers(new Array(quizQuestions.length).fill(null));
    setQuizState('active');
  }, [attemptNumber]);

  const handleGoHome = useCallback(() => {
    if (quizState === 'results' && attemptNumber >= MAX_ATTEMPTS) {
      return;
    }
    setQuizState('welcome');
  }, [quizState, attemptNumber]);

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
    <div className="h-[100dvh] w-screen overflow-hidden flex items-center justify-center p-0 md:p-3 lg:p-5 bg-gradient-to-br from-[#070D1F] via-[#101E38] to-[#1A3352] text-slate-900">
      {/* Fixed 16:9 Slide Stage (scales smoothly to always fit 100% inside viewport) */}
      <div className="w-full h-full md:w-[min(96vw,calc((100dvh-2rem)*16/9))] md:h-[min(calc(100dvh-2rem),calc(96vw*9/16))] md:max-w-[1280px] md:max-h-[720px] flex flex-col bg-white md:rounded-2xl shadow-[0_24px_70px_rgba(0,0,0,0.55)] md:border md:border-white/15 overflow-hidden">
        {/* Top Fixed Slide Header Bar */}
        <header className="bg-gradient-to-r from-[#0B152E] via-[#152B52] to-[#1B425E] text-white shrink-0">
          <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="font-serif text-sm sm:text-[15px] font-semibold truncate">
                El Ministerio de la Diaconía
              </span>
              {quizState !== 'welcome' && studentName && (
                <>
                  <span className="hidden sm:inline text-slate-400 text-xs">·</span>
                  <span className="hidden sm:inline text-slate-200 text-xs truncate">
                    {studentName} {studentLastName}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 text-xs font-mono tabular-nums text-slate-200">
              <span className="text-amber-300 font-semibold">
                Intento {attemptNumber}/{MAX_ATTEMPTS}
              </span>
              {quizState === 'active' && (
                <>
                  <span className="text-slate-500">·</span>
                  <span>
                    Pregunta{' '}
                    <strong className="text-white">{currentQuestionIndex + 1}</strong>/
                    {quizQuestions.length}
                  </span>
                  <span className="hidden md:inline text-slate-500">·</span>
                  <span className="hidden md:inline text-slate-300">
                    {answeredCount} respondidas
                  </span>
                </>
              )}
              {quizState === 'results' && (
                <>
                  <span className="text-slate-500">·</span>
                  <span className="text-emerald-300 font-semibold">
                    Finalizado ({scoreSummary.percentage}%)
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Sleek continuous progress rail */}
          <div className="h-1 w-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-teal-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </header>

        {/* Central Slide Viewport (fixed frame, internal scroll only as safe fallback) */}
        <main className="flex-1 min-h-0 overflow-hidden bg-slate-50">
          {quizState === 'welcome' && (
            <WelcomeScreen
              onStart={handleStartQuiz}
              totalQuestions={quizQuestions.length}
              totalPoints={totalPoints}
              initialName={studentName}
              initialLastName={studentLastName}
              attemptNumber={attemptNumber}
              maxAttempts={MAX_ATTEMPTS}
            />
          )}

          {quizState === 'active' && (
            <QuestionDisplay
              key={`${attemptNumber}-${quizQuestions[currentQuestionIndex].id}`}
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
              attemptNumber={attemptNumber}
              maxAttempts={MAX_ATTEMPTS}
              onSecondAttempt={handleStartSecondAttempt}
              questions={quizQuestions}
              userAnswers={userAnswers}
            />
          )}
        </main>

        {/* Bottom Fixed Slide Navigation Bar */}
        <footer className="bg-[#0B132B] border-t border-white/10 text-slate-300 px-4 sm:px-6 py-2 shrink-0">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-300 truncate">
              <span className="font-serif font-semibold text-white">
                Evaluación Académica · Capítulos 1 al 8
              </span>
              <span className="hidden sm:inline text-slate-500">·</span>
              <span className="hidden sm:inline text-slate-400">
                Humberto Pérez
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {!(quizState === 'results' && attemptNumber >= MAX_ATTEMPTS) && (
                <button
                  type="button"
                  onClick={handleGoHome}
                  title="Volver a la portada"
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Home className="w-4 h-4" />
                </button>
              )}

              {quizState === 'active' && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevQuestion}
                    disabled={currentQuestionIndex === 0}
                    title="Pregunta anterior"
                    className="px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1 text-slate-200 hover:text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Anterior</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSkipNextQuestion}
                    disabled={currentQuestionIndex === quizQuestions.length - 1}
                    title="Ir a la siguiente pregunta"
                    className="px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1 text-slate-200 hover:text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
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
    </div>
  );
};

export default App;