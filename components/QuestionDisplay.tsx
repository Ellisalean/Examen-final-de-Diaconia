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

  const [selectedDragId, setSelectedDragId] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [draggedParagraphIndex, setDraggedParagraphIndex] = useState<number | null>(null);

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
  // COMPACT SLIDE RENDERERS BY QUESTION TYPE
  // =========================================================================

  const renderMultipleChoice = () => {
    const selectedId = typeof answer === 'string' ? answer : '';
    return (
      <div className="space-y-2">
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
              cardStyle = 'border-rose-400 bg-rose-50/80 text-rose-950';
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
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-start gap-3 ${cardStyle} ${
                isSubmitted ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-md border text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${badgeStyle}`}
              >
                {OPTION_LETTERS[idx] || idx + 1}
              </span>
              <span className="text-[13px] sm:text-sm leading-snug flex-grow">
                {option.text}
              </span>
              {isSubmitted && option.isCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              )}
              {isSubmitted && isSelected && !option.isCorrect && (
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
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
      <div className="space-y-2.5">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Conceptos disponibles (arrastra o haz clic para asignar)
            </span>
            {!isSubmitted && Object.keys(userMap).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setAnswer({});
                  setSelectedDragId(null);
                }}
                className="text-[11px] text-slate-500 hover:text-[#1B3A6B] flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reiniciar
              </button>
            )}
          </div>

          {availableItems.length === 0 ? (
            <p className="text-xs text-slate-500 italic py-0.5">
              Todos los conceptos ubicados. Haz clic en una casilla asignada si deseas cambiarla.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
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
                    onClick={() => setSelectedDragId(isSelected ? null : item.id)}
                    disabled={isSubmitted}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1 cursor-grab active:cursor-grabbing ${
                      isSelected
                        ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-sm ring-2 ring-amber-400/60'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-[#1B3A6B] hover:bg-slate-50 shadow-sm'
                    }`}
                  >
                    <GripVertical className="w-3 h-3 opacity-60 shrink-0" />
                    <span>{item.text}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="space-y-1.5">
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
                className={`px-3 py-2 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center gap-2.5 ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50/70'
                    : isWrong
                      ? 'border-rose-400 bg-rose-50/70'
                      : selectedDragId
                        ? 'border-dashed border-[#1B3A6B] bg-[#1B3A6B]/[0.03] cursor-pointer hover:bg-[#1B3A6B]/[0.07]'
                        : 'border-slate-200 bg-white'
                }`}
              >
                <div className="sm:w-48 shrink-0">
                  {placedItem ? (
                    <div
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between gap-1.5 ${
                        isCorrect
                          ? 'bg-emerald-600 text-white'
                          : isWrong
                            ? 'bg-rose-600 text-white'
                            : 'bg-gradient-to-r from-[#0F2044] to-[#1B3A6B] text-white cursor-pointer hover:opacity-90'
                      }`}
                    >
                      <span className="truncate">{placedItem.text}</span>
                      {!isSubmitted && <X className="w-3 h-3 shrink-0 opacity-80" />}
                      {isCorrect && <Check className="w-3.5 h-3.5 shrink-0" />}
                      {isWrong && <X className="w-3.5 h-3.5 shrink-0" />}
                    </div>
                  ) : (
                    <div className="px-2.5 py-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-[11px] text-slate-400 text-center">
                      {selectedDragId ? 'Clic aquí para soltar' : 'Suelta aquí el concepto'}
                    </div>
                  )}
                </div>

                <div className="flex-grow text-xs sm:text-[13px] text-slate-700 leading-snug">
                  <p>{target.text}</p>
                  {isWrong && expectedItem && (
                    <p className="mt-0.5 text-[11px] font-semibold text-emerald-700">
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
      <div className="space-y-3">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Banco de palabras (arrastra o haz clic para insertar)
            </span>
            {!isSubmitted && Object.keys(userMap).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setAnswer({});
                  setSelectedWord(null);
                }}
                className="text-[11px] text-slate-500 hover:text-[#1B3A6B] flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Limpiar espacios
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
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
                  className={`px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold border transition-all ${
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

        <div className="p-4 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm sm:text-[15px] leading-[2.2] shadow-inner">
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
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 min-w-[96px] justify-center rounded-lg text-xs sm:text-sm font-semibold border transition-all ${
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
                  {!isSubmitted && placedWord && <X className="w-3 h-3 opacity-80" />}
                </button>
                {isWrong && (
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md">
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
      <div className="space-y-3">
        <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200 text-slate-800 text-sm sm:text-[15px] leading-[2.25]">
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
              <span key={idx} className="inline-flex items-center gap-1 mx-1 align-baseline">
                <select
                  value={selectedVal}
                  disabled={isSubmitted}
                  onChange={(e) => handleSelectChange(blankId, e.target.value)}
                  aria-label={`Espacio ${Number(blankId) + 1}`}
                  className={`px-2.5 py-0.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/25 ${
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
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md">
                    ✓ {group.correctAnswer}
                  </span>
                )}
              </span>
            );
          })}
        </div>
        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[#1E4E68] shrink-0" />
          <span>Opciones sugeridas integradas para evitar ambigüedades ortográficas.</span>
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
      <div className="space-y-1.5">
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
              className={`px-3 py-2 rounded-xl border transition-all flex items-center gap-2.5 ${
                isCorrectPos
                  ? 'border-emerald-500 bg-emerald-50/75'
                  : isWrongPos
                    ? 'border-rose-400 bg-rose-50/75'
                    : 'border-slate-200 bg-white hover:border-[#1B3A6B]/50 shadow-sm cursor-grab active:cursor-grabbing'
              }`}
            >
              <div className="flex items-center gap-1 shrink-0">
                {!isSubmitted && <GripVertical className="w-3.5 h-3.5 text-slate-400" />}
                <span
                  className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center ${
                    isCorrectPos
                      ? 'bg-emerald-600 text-white'
                      : isWrongPos
                        ? 'bg-rose-600 text-white'
                        : 'bg-gradient-to-br from-[#0F2044] to-[#1B3A6B] text-white'
                  }`}
                >
                  {index + 1}
                </span>
              </div>

              <div className="flex-grow min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h4 className="text-xs sm:text-[13px] font-bold text-slate-900">
                    {item.title}
                  </h4>
                  {isCorrectPos && (
                    <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Correcto
                    </span>
                  )}
                  {isWrongPos && (
                    <span className="text-[11px] font-semibold text-rose-700">
                      Paso #{item.correctOrder + 1}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-snug mt-0.5">
                  {item.text}
                </p>
              </div>

              {!isSubmitted && (
                <div className="flex flex-col gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveItem(index, index - 1)}
                    disabled={index === 0}
                    title="Subir paso"
                    className="p-1 rounded border border-slate-200 bg-slate-50 text-slate-600 hover:bg-[#1B3A6B] hover:text-white hover:border-[#1B3A6B] disabled:opacity-30 transition-colors cursor-pointer"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(index, index + 1)}
                    disabled={index === orderedIds.length - 1}
                    title="Bajar paso"
                    className="p-1 rounded border border-slate-200 bg-slate-50 text-slate-600 hover:bg-[#1B3A6B] hover:text-white hover:border-[#1B3A6B] disabled:opacity-30 transition-colors cursor-pointer"
                  >
                    <ArrowDown className="w-3 h-3" />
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
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2">
          <span className="flex items-center gap-1.5 font-medium text-slate-700">
            <Highlighter className="w-3.5 h-3.5 text-amber-600" />
            {question.markWordsPromptHint ||
              `Selecciona las ${targetCount} palabras clave`}
          </span>
          <span className="font-mono tabular-nums font-semibold text-[#1B3A6B]">
            Marcadas: {selectedIndices.length} / {targetCount}
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 text-sm sm:text-base leading-[2.15] select-none">
          {tokens.map((token, idx) => {
            const isSelected = selectedIndices.includes(idx);
            let tokenClass =
              'text-slate-800 hover:bg-amber-100/70 hover:text-slate-950 border-transparent';

            if (!isSubmitted && isSelected) {
              tokenClass = 'bg-[#1B3A6B] text-white border-[#1B3A6B] shadow-sm';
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
                    <Check className="w-3 h-3 text-emerald-700" />
                  )}
                  {isSubmitted && isSelected && !token.isTarget && (
                    <X className="w-3 h-3 text-rose-700" />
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
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-600">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-emerald-200 border border-emerald-500 inline-block" />
              Acertada
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-amber-100 border border-dashed border-amber-500 inline-block" />
              Omitida
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-rose-200 border border-rose-400 inline-block" />
              Incorrecta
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
      <div className="space-y-2.5">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#1B3A6B] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Guía de evaluación · 4 ejes clave</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {criteria.map((criterion, idx) => {
              const resultItem = evaluation?.essayBreakdown?.find(
                (b) => b.criterionId === criterion.id
              );
              const met = resultItem?.met;

              return (
                <div
                  key={criterion.id}
                  className={`px-2.5 py-1.5 rounded-lg border text-[11px] transition-colors ${
                    isSubmitted
                      ? met
                        ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                        : 'bg-amber-50/80 border-amber-300 text-amber-950'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 font-semibold">
                    <span className="truncate">
                      {idx + 1}. {criterion.label}
                    </span>
                    {isSubmitted && (
                      <span
                        className={`shrink-0 flex items-center gap-0.5 ${
                          met ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {met ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <AlertCircle className="w-3 h-3" />
                        )}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-500 leading-tight mt-0.5 line-clamp-2">
                    {criterion.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <textarea
            value={text}
            disabled={isSubmitted}
            maxLength={maxLen}
            onChange={(e) => setAnswer(e.target.value.slice(0, maxLen))}
            rows={isSubmitted ? 3 : 4}
            placeholder="Redacta aquí tu síntesis personal sobre el ministerio de la diaconía integrando los 4 ejes..."
            className="w-full p-3 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-800 leading-relaxed focus:outline-none focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 disabled:bg-slate-50 disabled:text-slate-700 transition-all resize-none"
          />
          <div className="mt-1 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 truncate">
              {text.trim().length < minLen && !isSubmitted
                ? `Sugerido: mínimo ${minLen} caracteres para desarrollar los 4 ejes.`
                : 'Tu reflexión completa se enviará al profesor en el reporte final.'}
            </span>
            <span
              className={`font-mono tabular-nums font-semibold shrink-0 ml-2 ${
                text.length >= maxLen
                  ? 'text-amber-700'
                  : text.trim().length >= minLen
                    ? 'text-emerald-700'
                    : 'text-slate-500'
              }`}
            >
              {text.length} / {maxLen}
            </span>
          </div>
        </div>

        {isSubmitted && question.modelAnswer && (
          <div className="p-2.5 rounded-xl bg-[#0F2044]/[0.04] border border-[#1B3A6B]/20">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1B3A6B] mb-0.5">
              Respuesta modelo de referencia
            </p>
            <p className="text-xs text-slate-800 leading-snug italic">
              «{question.modelAnswer}»
            </p>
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
    <div className="h-full flex flex-col bg-white overflow-hidden">
      {/* Compact Metadata Strip */}
      <div className="bg-slate-100/90 border-b border-slate-200 px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 text-xs text-slate-600 min-w-0">
          <BookOpen className="w-3.5 h-3.5 text-[#1B3A6B] shrink-0" />
          <span className="font-semibold text-slate-800 truncate">{question.chapter}</span>
          <span className="text-slate-400">·</span>
          <span className="text-amber-700 font-semibold shrink-0">{question.typeLabel}</span>
        </div>
        <div className="text-xs font-mono tabular-nums text-slate-600 shrink-0">
          Valor:{' '}
          <span className="font-semibold text-[#1B3A6B]">{question.points} pts</span>
        </div>
      </div>

      {/* Main 16:9 Split Workspace */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Visual & Feedback Column on Desktop */}
        {question.image && (
          <div className="hidden lg:flex lg:col-span-4 bg-slate-50/80 border-r border-slate-200 p-4 flex-col justify-between gap-3 overflow-y-auto">
            <div>
              <div className="relative rounded-xl overflow-hidden shadow-sm border border-slate-200/80 aspect-[4/3]">
                <img
                  src={question.image}
                  alt={question.imageCaption || question.chapter}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/45 via-transparent to-transparent" />
              </div>
              {question.imageCaption && (
                <p className="mt-2 text-xs text-slate-500 leading-snug italic">
                  {question.imageCaption}
                </p>
              )}
            </div>

            {/* On desktop, place theological feedback right in the left panel after submit so the right stage stays uncluttered and 100% visible! */}
            {isSubmitted && evaluation ? (
              <div
                className={`rounded-xl p-3.5 border text-xs ${
                  evaluation.status === 'correct'
                    ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                    : evaluation.status === 'partial'
                      ? 'bg-amber-50/90 border-amber-300 text-amber-950'
                      : 'bg-rose-50/90 border-rose-300 text-rose-950'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-bold mb-1.5">
                  <span className="flex items-center gap-1.5">
                    {evaluation.status === 'correct' && (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>¡Correcto!</span>
                      </>
                    )}
                    {evaluation.status === 'partial' && (
                      <>
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>
                          Parcial ({evaluation.correctCount}/{evaluation.totalCount})
                        </span>
                      </>
                    )}
                    {evaluation.status === 'incorrect' && (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>Por reforzar</span>
                      </>
                    )}
                  </span>
                  <span className="font-mono tabular-nums">
                    +{evaluation.earnedPoints}/{evaluation.maxPoints} pts
                  </span>
                </div>
                <p className="leading-relaxed opacity-90">{question.explanation}</p>
              </div>
            ) : (
              <div className="pt-2.5 border-t border-slate-200/80 text-[11px] text-slate-500 leading-snug">
                <span className="font-semibold text-slate-700 block mb-0.5">
                  Fuente del seminario
                </span>
                Humberto Pérez, <em>El Ministerio de la Diaconía</em> (Capítulos 1–8).
              </div>
            )}
          </div>
        )}

        {/* Right Interactive Column with Pinned Action Footer */}
        <div
          className={`${
            question.image ? 'lg:col-span-8' : 'lg:col-span-12'
          } flex flex-col min-h-0 overflow-hidden`}
        >
          {/* Scroll-safe interactive body */}
          <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-3.5 sm:py-4">
            <h2 className="font-serif text-base sm:text-[18px] font-bold text-slate-900 leading-snug">
              {question.questionText}
            </h2>
            {question.instruction && (
              <p className="mt-1 text-xs text-slate-500">
                {question.instruction}
              </p>
            )}

            <div className="mt-3.5">{renderInteractiveStage()}</div>

            {/* Mobile/tablet feedback (shown inline below interactive area when left column is hidden) */}
            {isSubmitted && evaluation && (
              <div
                className={`lg:hidden mt-3.5 rounded-xl p-3.5 border text-xs ${
                  evaluation.status === 'correct'
                    ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                    : evaluation.status === 'partial'
                      ? 'bg-amber-50/90 border-amber-300 text-amber-950'
                      : 'bg-rose-50/90 border-rose-300 text-rose-950'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-bold mb-1">
                  <span className="flex items-center gap-1.5">
                    {evaluation.status === 'correct' && (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>¡Respuesta correcta!</span>
                      </>
                    )}
                    {evaluation.status === 'partial' && (
                      <>
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>
                          Parcialmente correcto ({evaluation.correctCount}/{evaluation.totalCount})
                        </span>
                      </>
                    )}
                    {evaluation.status === 'incorrect' && (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>Respuesta por reforzar</span>
                      </>
                    )}
                  </span>
                  <span className="font-mono tabular-nums">
                    +{evaluation.earnedPoints}/{evaluation.maxPoints} pts
                  </span>
                </div>
                <p className="leading-relaxed opacity-90">{question.explanation}</p>
              </div>
            )}
          </div>

          {/* Pinned Action Bar — ALWAYS visible at bottom of slide */}
          <div className="px-4 sm:px-6 py-2.5 bg-slate-50/90 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
            <span className="text-[11px] text-slate-500 hidden sm:inline">
              {!isSubmitted
                ? 'Completa tu respuesta y pulsa verificar para ver la retroalimentación.'
                : 'Retroalimentación registrada. Continúa cuando estés listo.'}
            </span>

            {!isSubmitted ? (
              <button
                type="button"
                onClick={handleVerify}
                disabled={!canSubmit}
                className="ml-auto px-5 py-2 rounded-lg font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-[#0F2044] via-[#1B3A6B] to-[#1E4E68] hover:from-[#162C5A] hover:to-[#245D7B] disabled:opacity-40 disabled:cursor-not-allowed shadow-sm hover:shadow transition-all cursor-pointer"
              >
                Verificar respuesta
              </button>
            ) : (
              <button
                type="button"
                onClick={handleContinue}
                className="ml-auto px-5 py-2 rounded-lg font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 shadow-sm hover:shadow transition-all flex items-center gap-1.5 cursor-pointer"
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
