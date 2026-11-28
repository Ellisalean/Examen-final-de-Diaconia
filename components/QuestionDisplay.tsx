import React, { useState, useMemo } from 'react';
import {
  Question,
  QuestionType,
  UserAnswer,
} from '../types';
import { evaluateQuestion, normalizeText } from '../utils/scoring';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Check,
  CheckCircle2,
  GripVertical,
  Highlighter,
  Info,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';

interface QuestionDisplayProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  initialAnswer: UserAnswer;
  onSaveAnswer: (answer: UserAnswer) => void;
  onNext: (answer: UserAnswer) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const QuestionDisplay: React.FC<QuestionDisplayProps> = ({
  question,
  questionNumber,
  totalQuestions,
  initialAnswer,
  onSaveAnswer,
  onNext,
}) => {
  // Determine default initial state per question type
  const getInitialValue = (): UserAnswer => {
    if (initialAnswer !== null && initialAnswer !== undefined) {
      return initialAnswer;
    }
    switch (question.type) {
      case QuestionType.DRAG_AND_DROP:
      case QuestionType.DRAG_THE_WORDS:
      case QuestionType.FILL_IN_THE_BLANK:
        return {};
      case QuestionType.SORT_PARAGRAPHS:
        return (question.paragraphs || []).map((p) => p.id);
      case QuestionType.MARK_THE_WORDS:
        return [];
      case QuestionType.OPEN_ENDED:
        return '';
      default:
        return null;
    }
  };

  const [answer, setAnswer] = useState<UserAnswer>(getInitialValue);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(
    initialAnswer !== null && initialAnswer !== undefined
  );

  // Interactive helper state for click-to-place & drag
  const [selectedDragId, setSelectedDragId] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [draggedParagraphIndex, setDraggedParagraphIndex] = useState<number | null>(null);

  // Deterministically sort word bank & fill-in options alphabetically so correct answer isn't always first
  const sortedWordBank = useMemo(() => {
    return [...(question.dragWordsBank || [])].sort((a, b) =>
      a.localeCompare(b, 'es', { sensitivity: 'base' })
    );
  }, [question.dragWordsBank]);

  const sortedFillOptionsMap = useMemo(() => {
    const map: Record<string, string[]> = {};
    (question.fillBlanksGroups || []).forEach((group) => {
      map[group.id] = [...group.options].sort((a, b) =>
        a.localeCompare(b, 'es', { sensitivity: 'base' })
      );
    });
    return map;
  }, [question.fillBlanksGroups]);

  // Check if user has provided enough input to submit
  const canSubmit = useMemo(() => {
    if (isSubmitted) return false;
    switch (question.type) {
      case QuestionType.MULTIPLE_CHOICE:
        return typeof answer === 'string' && answer.length > 0;
      case QuestionType.DRAG_AND_DROP: {
        const map = (answer as Record<string, string>) || {};
        const total = question.dropTargets?.length || 0;
        return total > 0 && Object.keys(map).length === total;
      }
      case QuestionType.DRAG_THE_WORDS: {
        const map = (answer as Record<string, string>) || {};
        const total = Object.keys(question.dragWordsCorrect || {}).length;
        return (
          total > 0 &&
          Object.keys(question.dragWordsCorrect || {}).every((k) => Boolean(map[k]))
        );
      }
      case QuestionType.FILL_IN_THE_BLANK: {
        const map = (answer as Record<string, string>) || {};
        const groups = question.fillBlanksGroups || [];
        return groups.length > 0 && groups.every((g) => Boolean(map[g.id]));
      }
      case QuestionType.SORT_PARAGRAPHS:
        return Array.isArray(answer) && answer.length > 0;
      case QuestionType.MARK_THE_WORDS:
        return Array.isArray(answer) && answer.length > 0;
      case QuestionType.OPEN_ENDED:
        return typeof answer === 'string' && answer.trim().length >= 20;
      default:
        return false;
    }
  }, [answer, isSubmitted, question]);

  const evaluation = useMemo(() => {
    if (!isSubmitted) return null;
    return evaluateQuestion(question, answer);
  }, [isSubmitted, question, answer]);

  const handleVerify = () => {
    if (!canSubmit) return;
    setIsSubmitted(true);
    setSelectedDragId(null);
    setSelectedWord(null);
    onSaveAnswer(answer);
  };

  const handleContinue = () => {
    onNext(answer);
  };

  // =========================================================================
  // RENDERERS BY QUESTION TYPE
  // =========================================================================

  const renderMultipleChoice = () => {
    const selectedId = typeof answer === 'string' ? answer : '';
    return (
      <div className="space-y-2.5">
        {(question.options || []).map((option, idx) => {
          const isSelected = selectedId === option.id;
          let cardStyle =
            'border-slate-200 bg-white hover:border-[#1B3A6B]/50 hover:bg-slate-50/80 text-slate-800';
          let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

          if (!isSubmitted && isSelected) {
            cardStyle =
              'border-[#1B3A6B] bg-[#1B3A6B]/[0.05] text-slate-900 ring-1 ring-[#1B3A6B]';
            badgeStyle = 'bg-[#1B3A6B] text-white border-[#1B3A6B]';
          } else if (isSubmitted) {
            if (option.isCorrect) {
              cardStyle =
                'border-emerald-500 bg-emerald-50/80 text-emerald-950 ring-1 ring-emerald-500/30';
              badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
            } else if (isSelected && !option.isCorrect) {
              cardStyle =
                'border-rose-400 bg-rose-50/80 text-rose-950';
              badgeStyle = 'bg-rose-600 text-white border-rose-600';
            } else {
              cardStyle = 'border-slate-200/70 bg-slate-50/50 text-slate-500';
              badgeStyle = 'bg-slate-100 text-slate-400 border-slate-200';
            }
          }

          return (
            <button
              key={option.id}
              type="button"
              disabled={isSubmitted}
              onClick={() => setAnswer(option.id)}
              className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3.5 ${cardStyle} ${
                isSubmitted ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg border text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${badgeStyle}`}
              >
                {OPTION_LETTERS[idx] || idx + 1}
              </span>
              <span className="text-sm sm:text-[15px] leading-relaxed flex-grow">
                {option.text}
              </span>
              {isSubmitted && option.isCorrect && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              )}
              {isSubmitted && isSelected && !option.isCorrect && (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    );
  };

  const renderDragAndDrop = () => {
    const userMap = (answer as Record<string, string>) || {};
    const usedIds = new Set(Object.values(userMap));
    const availableItems = (question.dragItems || []).filter(
      (item) => !usedIds.has(item.id)
    );

    const assignItemToTarget = (targetId: string, dragId: string) => {
      if (isSubmitted) return;
      const updated = { ...userMap };
      // Remove dragId from any previous target
      Object.keys(updated).forEach((k) => {
        if (updated[k] === dragId) delete updated[k];
      });
      updated[targetId] = dragId;
      setAnswer(updated);
      setSelectedDragId(null);
    };

    const clearTarget = (targetId: string) => {
      if (isSubmitted) return;
      const updated = { ...userMap };
      delete updated[targetId];
      setAnswer(updated);
    };

    return (
      <div className="space-y-4">
        {/* Source Items Bank */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Conceptos disponibles (arrastra o haz clic para asignar)
            </span>
            {!isSubmitted && Object.keys(userMap).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setAnswer({});
                  setSelectedDragId(null);
                }}
                className="text-xs text-slate-500 hover:text-[#1B3A6B] flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reiniciar
              </button>
            )}
          </div>

          {availableItems.length === 0 ? (
            <p className="text-xs text-slate-500 italic py-1">
              Todos los conceptos han sido ubicados. Haz clic en cualquier casilla asignada si deseas cambiarla.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {availableItems.map((item) => {
                const isSelected = selectedDragId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable={!isSubmitted}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', item.id);
                      setSelectedDragId(item.id);
                    }}
                    onClick={() =>
                      setSelectedDragId(isSelected ? null : item.id)
                    }
                    disabled={isSubmitted}
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-all flex items-center gap-1.5 cursor-grab active:cursor-grabbing ${
                      isSelected
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-md ring-2 ring-amber-400/60'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-[#1B3A6B] hover:bg-slate-50 shadow-sm'
                    }`}
                  >
                    <GripVertical className="w-3.5 h-3.5 opacity-60 shrink-0" />
                    <span>{item.text}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Drop Targets List */}
        <div className="space-y-2.5">
          {(question.dropTargets || []).map((target) => {
            const placedId = userMap[target.id];
            const placedItem = question.dragItems?.find((d) => d.id === placedId);
            const expectedId = question.correctMapping?.[target.id];
            const expectedItem = question.dragItems?.find((d) => d.id === expectedId);
            const isCorrect = isSubmitted && placedId === expectedId;
            const isWrong = isSubmitted && placedId !== expectedId;

            return (
              <div
                key={target.id}
                onDragOver={(e) => {
                  if (!isSubmitted) e.preventDefault();
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const dragId = e.dataTransfer.getData('text/plain') || selectedDragId;
                  if (dragId) assignItemToTarget(target.id, dragId);
                }}
                onClick={() => {
                  if (isSubmitted) return;
                  if (selectedDragId) {
                    assignItemToTarget(target.id, selectedDragId);
                  } else if (placedId) {
                    clearTarget(target.id);
                  }
                }}
                className={`p-3.5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center gap-3 ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50/70'
                    : isWrong
                      ? 'border-rose-400 bg-rose-50/70'
                      : selectedDragId
                        ? 'border-dashed border-[#1B3A6B] bg-[#1B3A6B]/[0.03] cursor-pointer hover:bg-[#1B3A6B]/[0.07]'
                        : 'border-slate-200 bg-white'
                }`}
              >
                {/* Drop Slot */}
                <div className="sm:w-56 shrink-0">
                  {placedItem ? (
                    <div
                      className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 ${
                        isCorrect
                          ? 'bg-emerald-600 text-white'
                          : isWrong
                            ? 'bg-rose-600 text-white'
                            : 'bg-gradient-to-r from-[#0F2044] to-[#1B3A6B] text-white cursor-pointer hover:opacity-90'
                      }`}
                    >
                      <span className="truncate">{placedItem.text}</span>
                      {!isSubmitted && <X className="w-3.5 h-3.5 shrink-0 opacity-80" />}
                      {isCorrect && <Check className="w-4 h-4 shrink-0" />}
                      {isWrong && <X className="w-4 h-4 shrink-0" />}
                    </div>
                  ) : (
                    <div className="px-3 py-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-400 text-center">
                      {selectedDragId ? 'Clic aquí para soltar' : 'Suelta aquí el concepto'}
                    </div>
                  )}
                </div>

                {/* Target Definition */}
                <div className="flex-grow text-sm text-slate-700 leading-relaxed">
                  <p>{target.text}</p>
                  {isWrong && expectedItem && (
                    <p className="mt-1.5 text-xs font-semibold text-emerald-700">
                      Correcto: {expectedItem.text}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDragTheWords = () => {
    const userMap = (answer as Record<string, string>) || {};
    const template = question.dragWordsTemplate || '';
    const parts = template.split(/(\{\{\d+\}\})/g);
    const blankKeys = Object.keys(question.dragWordsCorrect || {}).sort();
    const usedWords = new Set(Object.values(userMap));

    const placeWordInBlank = (blankKey: string, word: string) => {
      if (isSubmitted) return;
      const updated = { ...userMap };
      Object.keys(updated).forEach((k) => {
        if (updated[k] === word) delete updated[k];
      });
      updated[blankKey] = word;
      setAnswer(updated);
      setSelectedWord(null);
    };

    const handleWordBankClick = (word: string) => {
      if (isSubmitted) return;
      if (selectedWord === word) {
        setSelectedWord(null);
        return;
      }
      // If there's an empty blank, clicking a word either selects it or fills the next empty blank seamlessly
      const firstEmpty = blankKeys.find((k) => !userMap[k]);
      if (firstEmpty) {
        placeWordInBlank(firstEmpty, word);
      } else {
        setSelectedWord(word);
      }
    };

    const clearBlank = (blankKey: string) => {
      if (isSubmitted) return;
      const updated = { ...userMap };
      delete updated[blankKey];
      setAnswer(updated);
    };

    return (
      <div className="space-y-4">
        {/* Word Bank */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Banco de palabras (arrastra o haz clic para insertar)
            </span>
            {!isSubmitted && Object.keys(userMap).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setAnswer({});
                  setSelectedWord(null);
                }}
                className="text-xs text-slate-500 hover:text-[#1B3A6B] flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Limpiar espacios
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {sortedWordBank.map((word) => {
              const isUsed = usedWords.has(word);
              const isSelected = selectedWord === word;
              return (
                <button
                  key={word}
                  type="button"
                  draggable={!isSubmitted && !isUsed}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', word);
                    setSelectedWord(word);
                  }}
                  onClick={() => !isUsed && handleWordBankClick(word)}
                  disabled={isSubmitted || isUsed}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold border transition-all ${
                    isUsed
                      ? 'bg-slate-100 text-slate-400 border-slate-200 line-through cursor-not-allowed'
                      : isSelected
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] ring-2 ring-amber-400/60 shadow-sm cursor-pointer'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-[#1B3A6B] hover:bg-slate-50 shadow-sm cursor-grab active:cursor-grabbing'
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>

        {/* Passage with inline slots */}
        <div className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 text-slate-800 text-[15px] sm:text-base leading-[2.3] shadow-inner">
          {parts.map((part, idx) => {
            const match = part.match(/^\{\{(\d+)\}\}$/);
            if (!match) {
              return <React.Fragment key={idx}>{part}</React.Fragment>;
            }
            const blankKey = match[1];
            const placedWord = userMap[blankKey];
            const expectedWord = question.dragWordsCorrect?.[blankKey] || '';
            const isCorrect =
              isSubmitted &&
              Boolean(placedWord) &&
              normalizeText(placedWord) === normalizeText(expectedWord);
            const isWrong = isSubmitted && !isCorrect;

            return (
              <span key={idx} className="inline-flex items-center gap-1 mx-1 align-baseline">
                <button
                  type="button"
                  onDragOver={(e) => {
                    if (!isSubmitted) e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const w = e.dataTransfer.getData('text/plain') || selectedWord;
                    if (w) placeWordInBlank(blankKey, w);
                  }}
                  onClick={() => {
                    if (isSubmitted) return;
                    if (selectedWord) {
                      placeWordInBlank(blankKey, selectedWord);
                    } else if (placedWord) {
                      clearBlank(blankKey);
                    }
                  }}
                  disabled={isSubmitted}
                  className={`inline-flex items-center gap-1.5 px-3 py-0.5 min-w-[110px] justify-center rounded-lg text-sm font-semibold border transition-all ${
                    isCorrect
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-500'
                      : isWrong
                        ? 'bg-rose-100 text-rose-900 border-rose-400 line-through'
                        : placedWord
                          ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] cursor-pointer hover:bg-[#162E57]'
                          : 'bg-amber-50/70 text-amber-800 border-dashed border-amber-400 hover:bg-amber-100/70 cursor-pointer'
                  }`}
                >
                  <span>{placedWord || `Espacio ${Number(blankKey) + 1}`}</span>
                  {!isSubmitted && placedWord && (
                    <X className="w-3 h-3 opacity-80" />
                  )}
                </button>
                {isWrong && (
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                    → {expectedWord}
                  </span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    );
  };

  const renderFillInTheBlank = () => {
    const userMap = (answer as Record<string, string>) || {};
    const template = question.fillBlanksTemplate || '';
    const parts = template.split(/(\{\{\d+\}\})/g);

    const handleSelectChange = (blankId: string, value: string) => {
      if (isSubmitted) return;
      setAnswer({ ...userMap, [blankId]: value });
    };

    return (
      <div className="space-y-4">
        <div className="p-5 sm:p-6 rounded-xl bg-slate-50/80 border border-slate-200 text-slate-800 text-[15px] sm:text-base leading-[2.35]">
          {parts.map((part, idx) => {
            const match = part.match(/^\{\{(\d+)\}\}$/);
            if (!match) {
              return <React.Fragment key={idx}>{part}</React.Fragment>;
            }
            const blankId = match[1];
            const group = question.fillBlanksGroups?.find((g) => g.id === blankId);
            const options = sortedFillOptionsMap[blankId] || [];
            const selectedVal = userMap[blankId] || '';
            const isCorrect =
              isSubmitted &&
              group &&
              normalizeText(selectedVal) === normalizeText(group.correctAnswer);
            const isWrong = isSubmitted && !isCorrect;

            return (
              <span key={idx} className="inline-flex items-center gap-1.5 mx-1 align-baseline">
                <select
                  value={selectedVal}
                  disabled={isSubmitted}
                  onChange={(e) => handleSelectChange(blankId, e.target.value)}
                  aria-label={`Espacio ${Number(blankId) + 1}`}
                  className={`px-3 py-1 rounded-lg text-sm font-semibold border transition-all focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/25 ${
                    isCorrect
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-500'
                      : isWrong
                        ? 'bg-rose-50 text-rose-900 border-rose-400'
                        : selectedVal
                          ? 'bg-white text-[#0F2044] border-[#1B3A6B]'
                          : 'bg-white text-slate-500 border-slate-300 hover:border-[#1B3A6B]'
                  }`}
                >
                  <option value="">— Selecciona —</option>
                  {options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {isWrong && group && (
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                    ✓ {group.correctAnswer}
                  </span>
                )}
              </span>
            );
          })}
        </div>
        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[#1E4E68] shrink-0" />
          <span>Cada espacio incluye opciones sugeridas para evaluar tu comprensión exacta sin ambigüedades ortográficas.</span>
        </p>
      </div>
    );
  };

  const renderSortParagraphs = () => {
    const orderedIds = Array.isArray(answer) ? (answer as string[]) : [];
    const itemsMap = new Map((question.paragraphs || []).map((p) => [p.id, p]));

    const moveItem = (fromIndex: number, toIndex: number) => {
      if (isSubmitted) return;
      if (toIndex < 0 || toIndex >= orderedIds.length) return;
      const updated = [...orderedIds];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      setAnswer(updated);
    };

    return (
      <div className="space-y-2.5">
        {orderedIds.map((id, index) => {
          const item = itemsMap.get(id);
          if (!item) return null;
          const isCorrectPos = isSubmitted && item.correctOrder === index;
          const isWrongPos = isSubmitted && item.correctOrder !== index;

          return (
            <div
              key={item.id}
              draggable={!isSubmitted}
              onDragStart={() => setDraggedParagraphIndex(index)}
              onDragOver={(e) => {
                if (!isSubmitted) e.preventDefault();
              }}
              onDrop={() => {
                if (
                  draggedParagraphIndex !== null &&
                  draggedParagraphIndex !== index
                ) {
                  moveItem(draggedParagraphIndex, index);
                }
                setDraggedParagraphIndex(null);
              }}
              className={`p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3 ${
                isCorrectPos
                  ? 'border-emerald-500 bg-emerald-50/75'
                  : isWrongPos
                    ? 'border-rose-400 bg-rose-50/75'
                    : 'border-slate-200 bg-white hover:border-[#1B3A6B]/50 shadow-sm cursor-grab active:cursor-grabbing'
              }`}
            >
              {/* Position Index & Grip */}
              <div className="flex flex-col items-center gap-1 pt-0.5 shrink-0">
                <span
                  className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${
                    isCorrectPos
                      ? 'bg-emerald-600 text-white'
                      : isWrongPos
                        ? 'bg-rose-600 text-white'
                        : 'bg-gradient-to-br from-[#0F2044] to-[#1B3A6B] text-white'
                  }`}
                >
                  {index + 1}
                </span>
                {!isSubmitted && (
                  <GripVertical className="w-4 h-4 text-slate-400" />
                )}
              </div>

              {/* Paragraph Content */}
              <div className="flex-grow min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h4 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h4>
                  {isCorrectPos && (
                    <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Posición correcta
                    </span>
                  )}
                  {isWrongPos && (
                    <span className="text-xs font-semibold text-rose-700">
                      Corresponde al paso #{item.correctOrder + 1}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                  {item.text}
                </p>
              </div>

              {/* Accessible Up/Down Controls */}
              {!isSubmitted && (
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveItem(index, index - 1)}
                    disabled={index === 0}
                    title="Subir paso"
                    className="p-1.5 rounded-md border border-slate-200 bg-slate-50 text-slate-600 hover:bg-[#1B3A6B] hover:text-white hover:border-[#1B3A6B] disabled:opacity-30 disabled:hover:bg-slate-50 disabled:hover:text-slate-600 transition-colors cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(index, index + 1)}
                    disabled={index === orderedIds.length - 1}
                    title="Bajar paso"
                    className="p-1.5 rounded-md border border-slate-200 bg-slate-50 text-slate-600 hover:bg-[#1B3A6B] hover:text-white hover:border-[#1B3A6B] disabled:opacity-30 disabled:hover:bg-slate-50 disabled:hover:text-slate-600 transition-colors cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderMarkTheWords = () => {
    const selectedIndices = Array.isArray(answer) ? (answer as number[]) : [];
    const tokens = question.markWordsTokens || [];
    const targetCount = tokens.filter((t) => t.isTarget).length;

    const toggleToken = (idx: number) => {
      if (isSubmitted) return;
      if (selectedIndices.includes(idx)) {
        setAnswer(selectedIndices.filter((i) => i !== idx));
      } else {
        setAnswer([...selectedIndices, idx]);
      }
    };

    return (
      <div className="space-y-3.5">
        <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
          <span className="flex items-center gap-1.5 font-medium text-slate-700">
            <Highlighter className="w-4 h-4 text-amber-600" />
            {question.markWordsPromptHint ||
              `Selecciona las ${targetCount} palabras clave`}
          </span>
          <span className="font-mono tabular-nums font-semibold text-[#1B3A6B]">
            Marcadas: {selectedIndices.length} / {targetCount}
          </span>
        </div>

        <div className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 text-base sm:text-lg leading-[2.25] select-none">
          {tokens.map((token, idx) => {
            const isSelected = selectedIndices.includes(idx);
            let tokenClass =
              'text-slate-800 hover:bg-amber-100/70 hover:text-slate-950 border-transparent';

            if (!isSubmitted && isSelected) {
              tokenClass =
                'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-sm';
            } else if (isSubmitted) {
              if (isSelected && token.isTarget) {
                tokenClass =
                  'bg-emerald-100 text-emerald-900 border-emerald-500 font-semibold';
              } else if (isSelected && !token.isTarget) {
                tokenClass =
                  'bg-rose-100 text-rose-900 border-rose-400 line-through';
              } else if (!isSelected && token.isTarget) {
                tokenClass =
                  'bg-amber-50 text-amber-900 border-dashed border-amber-500 font-semibold';
              } else {
                tokenClass = 'text-slate-500 border-transparent';
              }
            }

            return (
              <React.Fragment key={idx}>
                <button
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => toggleToken(idx)}
                  className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border transition-all ${tokenClass} ${
                    isSubmitted ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span>{token.text}</span>
                  {isSubmitted && isSelected && token.isTarget && (
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  )}
                  {isSubmitted && isSelected && !token.isTarget && (
                    <X className="w-3.5 h-3.5 text-rose-700" />
                  )}
                </button>
                {token.punctuationAfter && (
                  <span className="text-slate-700">{token.punctuationAfter}</span>
                )}{' '}
              </React.Fragment>
            );
          })}
        </div>

        {isSubmitted && (
          <div className="flex flex-wrap gap-4 text-xs text-slate-600 pt-1">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-200 border border-emerald-500 inline-block" />
              Palabra clave acertada
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-100 border border-dashed border-amber-500 inline-block" />
              Palabra clave omitida
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-200 border border-rose-400 inline-block" />
              Marcada incorrectamente
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderOpenEnded = () => {
    const text = typeof answer === 'string' ? answer : '';
    const maxLen = question.maxLength ?? 500;
    const minLen = question.minLength ?? 80;
    const criteria = question.rubricCriteria || [];

    return (
      <div className="space-y-4">
        {/* Transparent Rubric Criteria Guide (Reduces ambiguity before writing) */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B3A6B] mb-2.5">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Guía de evaluación · 4 ejes que se valorarán en tu reflexión</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {criteria.map((criterion, idx) => {
              const resultItem = evaluation?.essayBreakdown?.find(
                (b) => b.criterionId === criterion.id
              );
              const met = resultItem?.met;

              return (
                <div
                  key={criterion.id}
                  className={`p-3 rounded-lg border text-xs transition-colors ${
                    isSubmitted
                      ? met
                        ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                        : 'bg-amber-50/80 border-amber-300 text-amber-950'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-semibold mb-0.5">
                    <span>
                      {idx + 1}. {criterion.label}
                    </span>
                    {isSubmitted && (
                      <span
                        className={`shrink-0 flex items-center gap-1 ${
                          met ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {met ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Abordado
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-3.5 h-3.5" /> Faltó precisar
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-600 leading-snug">
                    {criterion.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Textarea with live 500-char counter */}
        <div>
          <textarea
            value={text}
            disabled={isSubmitted}
            maxLength={maxLen}
            onChange={(e) => setAnswer(e.target.value.slice(0, maxLen))}
            rows={5}
            placeholder="Redacta aquí tu síntesis personal sobre el ministerio de la diaconía integrando los cuatro ejes de arriba..."
            className="w-full p-4 rounded-xl border border-slate-300 bg-white text-sm sm:text-[15px] text-slate-800 leading-relaxed focus:outline-none focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 disabled:bg-slate-50 disabled:text-slate-700 transition-all resize-none"
          />
          <div className="mt-1.5 flex items-center justify-between text-xs">
            <span className="text-slate-500">
              {text.trim().length < minLen && !isSubmitted
                ? `Sugerido: al menos ${minLen} caracteres para desarrollar los 4 ejes.`
                : 'Tu reflexión completa también será enviada al docente en el reporte final.'}
            </span>
            <span
              className={`font-mono tabular-nums font-semibold ${
                text.length >= maxLen
                  ? 'text-amber-700'
                  : text.trim().length >= minLen
                    ? 'text-emerald-700'
                    : 'text-slate-500'
              }`}
            >
              {text.length} / {maxLen} caracteres
            </span>
          </div>
        </div>

        {/* Model Answer shown after submission for immediate formative feedback */}
        {isSubmitted && question.modelAnswer && (
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#0F2044]/[0.04] to-[#1E4E68]/[0.08] border border-[#1B3A6B]/20">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B3A6B] mb-1.5">
              Respuesta modelo de referencia (autoevaluación)
            </p>
            <p className="text-sm text-slate-800 leading-relaxed italic">
              «{question.modelAnswer}»
            </p>
            {evaluation?.essayTooShort && (
              <p className="mt-2 text-xs text-amber-800 font-medium">
                Nota: tu respuesta fue muy breve (menor a {minLen} caracteres), por lo que la calificación automática aplicó un ajuste proporcional.
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderInteractiveStage = () => {
    switch (question.type) {
      case QuestionType.MULTIPLE_CHOICE:
        return renderMultipleChoice();
      case QuestionType.DRAG_AND_DROP:
        return renderDragAndDrop();
      case QuestionType.DRAG_THE_WORDS:
        return renderDragTheWords();
      case QuestionType.FILL_IN_THE_BLANK:
        return renderFillInTheBlank();
      case QuestionType.SORT_PARAGRAPHS:
        return renderSortParagraphs();
      case QuestionType.MARK_THE_WORDS:
        return renderMarkTheWords();
      case QuestionType.OPEN_ENDED:
        return renderOpenEnded();
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden">
      {/* Editorial Top Bar (Zero-Pill Inline Metadata) */}
      <div className="bg-gradient-to-r from-[#0F2044] via-[#1B3A6B] to-[#1E4E68] px-5 sm:px-7 py-4 text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
          <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
          <span className="font-medium text-white">{question.chapter}</span>
          <span className="text-slate-400">·</span>
          <span className="text-amber-300 font-medium">{question.typeLabel}</span>
        </div>
        <div className="text-xs sm:text-sm font-mono tabular-nums text-slate-200">
          Pregunta {questionNumber}/{totalQuestions} ·{' '}
          <span className="text-amber-300 font-semibold">
            {question.points} pts
          </span>
        </div>
      </div>

      {/* Main Responsive Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left/Top Thematic Visual Context */}
        {question.image && (
          <div className="lg:col-span-4 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200 p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="relative rounded-xl overflow-hidden shadow-md border border-slate-200/80 aspect-[16/10] lg:aspect-[4/3]">
                <img
                  src={question.image}
                  alt={question.imageCaption || question.chapter}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/55 via-transparent to-transparent" />
              </div>
              {question.imageCaption && (
                <p className="mt-2.5 text-xs text-slate-500 leading-relaxed italic">
                  {question.imageCaption}
                </p>
              )}
            </div>

            <div className="hidden lg:block pt-3 border-t border-slate-200/80 text-xs text-slate-500 leading-relaxed">
              <span className="font-semibold text-slate-700 block mb-0.5">
                Referencia del curso
              </span>
              Humberto Pérez, <em>El Ministerio de la Diaconía</em> (Capítulos 1–8).
            </div>
          </div>
        )}

        {/* Right/Main Interactive Question Workspace */}
        <div
          className={`${
            question.image ? 'lg:col-span-8' : 'lg:col-span-12'
          } p-5 sm:p-7 flex flex-col justify-between gap-6`}
        >
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {question.questionText}
            </h2>
            {question.instruction && (
              <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                {question.instruction}
              </p>
            )}

            <div className="mt-5">{renderInteractiveStage()}</div>
          </div>

          {/* Immediate Theological Feedback Panel */}
          {isSubmitted && evaluation && (
            <div
              className={`rounded-xl p-4 sm:p-5 border ${
                evaluation.status === 'correct'
                  ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                  : evaluation.status === 'partial'
                    ? 'bg-amber-50/85 border-amber-300 text-amber-950'
                    : 'bg-rose-50/80 border-rose-300 text-rose-950'
              }`}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
                  {evaluation.status === 'correct' && (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>¡Respuesta correcta!</span>
                    </>
                  )}
                  {evaluation.status === 'partial' && (
                    <>
                      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                      <span>
                        Parcialmente correcto
                        {evaluation.totalCount
                          ? ` (${evaluation.correctCount} de ${evaluation.totalCount})`
                          : ''}
                      </span>
                    </>
                  )}
                  {evaluation.status === 'incorrect' && (
                    <>
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      <span>Respuesta por reforzar</span>
                    </>
                  )}
                </div>

                <span className="font-mono text-xs sm:text-sm font-semibold tabular-nums">
                  +{evaluation.earnedPoints} / {evaluation.maxPoints} pts
                </span>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                {question.explanation}
              </p>
            </div>
          )}

          {/* Action Bar */}
          <div className="pt-3 border-t border-slate-200/80 flex items-center justify-end gap-3">
            {!isSubmitted ? (
              <button
                type="button"
                onClick={handleVerify}
                disabled={!canSubmit}
                className="px-6 py-2.5 rounded-lg font-semibold text-sm text-white bg-gradient-to-r from-[#0F2044] via-[#1B3A6B] to-[#1E4E68] hover:from-[#162C5A] hover:to-[#245D7B] disabled:opacity-40 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                Verificar respuesta
              </button>
            ) : (
              <button
                type="button"
                onClick={handleContinue}
                className="px-6 py-2.5 rounded-lg font-semibold text-sm text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>
                  {questionNumber === totalQuestions
                    ? 'Finalizar y ver certificado'
                    : 'Siguiente pregunta'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionDisplay;
