import { Question, QuestionEvaluation, QuestionType, UserAnswer } from '../types';

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function evaluateQuestion(
  question: Question,
  answer: UserAnswer
): QuestionEvaluation {
  const maxPoints = question.points;

  if (answer === null || answer === undefined) {
    return { earnedPoints: 0, maxPoints, status: 'incorrect' };
  }

  switch (question.type) {
    case QuestionType.MULTIPLE_CHOICE: {
      const selected = question.options?.find(
        (opt) => opt.id === answer || opt.text === answer
      );
      const isCorrect = Boolean(selected?.isCorrect);
      return {
        earnedPoints: isCorrect ? maxPoints : 0,
        maxPoints,
        status: isCorrect ? 'correct' : 'incorrect',
      };
    }

    case QuestionType.DRAG_AND_DROP: {
      const mapping = question.correctMapping || {};
      const targetIds = Object.keys(mapping);
      const userMap =
        typeof answer === 'object' && !Array.isArray(answer)
          ? (answer as Record<string, string>)
          : {};
      let correctCount = 0;
      targetIds.forEach((targetId) => {
        if (userMap[targetId] === mapping[targetId]) {
          correctCount++;
        }
      });
      const totalCount = targetIds.length || 1;
      const earnedPoints = Number(
        ((correctCount / totalCount) * maxPoints).toFixed(2)
      );
      const status =
        correctCount === totalCount
          ? 'correct'
          : correctCount > 0
            ? 'partial'
            : 'incorrect';
      return { earnedPoints, maxPoints, status, correctCount, totalCount };
    }

    case QuestionType.DRAG_THE_WORDS: {
      const correctMap = question.dragWordsCorrect || {};
      const blankIds = Object.keys(correctMap);
      const userMap =
        typeof answer === 'object' && !Array.isArray(answer)
          ? (answer as Record<string, string>)
          : {};
      let correctCount = 0;
      blankIds.forEach((blankId) => {
        if (
          userMap[blankId] &&
          normalizeText(userMap[blankId]) === normalizeText(correctMap[blankId])
        ) {
          correctCount++;
        }
      });
      const totalCount = blankIds.length || 1;
      const earnedPoints = Number(
        ((correctCount / totalCount) * maxPoints).toFixed(2)
      );
      const status =
        correctCount === totalCount
          ? 'correct'
          : correctCount > 0
            ? 'partial'
            : 'incorrect';
      return { earnedPoints, maxPoints, status, correctCount, totalCount };
    }

    case QuestionType.FILL_IN_THE_BLANK: {
      const groups = question.fillBlanksGroups || [];
      const userMap =
        typeof answer === 'object' && !Array.isArray(answer)
          ? (answer as Record<string, string>)
          : {};
      let correctCount = 0;
      groups.forEach((group) => {
        if (
          userMap[group.id] &&
          normalizeText(userMap[group.id]) ===
            normalizeText(group.correctAnswer)
        ) {
          correctCount++;
        }
      });
      const totalCount = groups.length || 1;
      const earnedPoints = Number(
        ((correctCount / totalCount) * maxPoints).toFixed(2)
      );
      const status =
        correctCount === totalCount
          ? 'correct'
          : correctCount > 0
            ? 'partial'
            : 'incorrect';
      return { earnedPoints, maxPoints, status, correctCount, totalCount };
    }

    case QuestionType.SORT_PARAGRAPHS: {
      const items = question.paragraphs || [];
      const userOrder = Array.isArray(answer) ? (answer as string[]) : [];
      let correctCount = 0;
      items.forEach((item) => {
        if (userOrder[item.correctOrder] === item.id) {
          correctCount++;
        }
      });
      const totalCount = items.length || 1;
      const earnedPoints = Number(
        ((correctCount / totalCount) * maxPoints).toFixed(2)
      );
      const status =
        correctCount === totalCount
          ? 'correct'
          : correctCount > 0
            ? 'partial'
            : 'incorrect';
      return { earnedPoints, maxPoints, status, correctCount, totalCount };
    }

    case QuestionType.MARK_THE_WORDS: {
      const tokens = question.markWordsTokens || [];
      const selectedIndices = Array.isArray(answer)
        ? (answer as number[])
        : [];
      const targetIndices = tokens
        .map((t, i) => (t.isTarget ? i : -1))
        .filter((i) => i !== -1);

      const hits = selectedIndices.filter((idx) =>
        targetIndices.includes(idx)
      ).length;
      const falsePositives = selectedIndices.filter(
        (idx) => !targetIndices.includes(idx)
      ).length;

      const totalCount = targetIndices.length || 1;
      // Penalize false positives proportionally to discourage clicking every word
      const netCorrect = Math.max(0, hits - falsePositives * 0.5);
      const earnedPoints = Number(
        ((netCorrect / totalCount) * maxPoints).toFixed(2)
      );

      const status =
        hits === totalCount && falsePositives === 0
          ? 'correct'
          : earnedPoints > 0
            ? 'partial'
            : 'incorrect';
      return {
        earnedPoints,
        maxPoints,
        status,
        correctCount: hits,
        totalCount,
      };
    }

    case QuestionType.OPEN_ENDED: {
      const text = typeof answer === 'string' ? answer.trim() : '';
      const minLen = question.minLength ?? 60;
      const normalized = normalizeText(text);
      const criteria = question.rubricCriteria || [];

      const essayBreakdown = criteria.map((criterion) => {
        const met = criterion.keywords.some((kw) =>
          normalized.includes(normalizeText(kw))
        );
        return {
          criterionId: criterion.id,
          label: criterion.label,
          description: criterion.description,
          met,
        };
      });

      const metCount = essayBreakdown.filter((c) => c.met).length;
      const totalCount = criteria.length || 1;
      const essayTooShort = text.length < minLen;

      // If student wrote a sincere response below minLen, cap at 50% of matched criteria
      const rawRatio = metCount / totalCount;
      const adjustedRatio = essayTooShort ? rawRatio * 0.5 : rawRatio;
      const earnedPoints = Number((adjustedRatio * maxPoints).toFixed(2));

      const status =
        metCount === totalCount && !essayTooShort
          ? 'correct'
          : earnedPoints > 0
            ? 'partial'
            : 'incorrect';

      return {
        earnedPoints,
        maxPoints,
        status,
        correctCount: metCount,
        totalCount,
        essayBreakdown,
        essayTooShort,
      };
    }

    default:
      return { earnedPoints: 0, maxPoints, status: 'incorrect' };
  }
}

export function calculateTotalScore(
  questions: Question[],
  userAnswers: UserAnswer[]
): { earned: number; total: number; percentage: number } {
  let rawEarned = 0;
  let total = 0;

  questions.forEach((q, idx) => {
    total += q.points;
    const evaluation = evaluateQuestion(q, userAnswers[idx]);
    rawEarned += evaluation.earnedPoints;
  });

  const earned = Math.round(rawEarned);
  const percentage = total > 0 ? Math.round((earned / total) * 100) : 0;
  return { earned, total, percentage };
}

export function formatAnswerForReport(
  question: Question,
  answer: UserAnswer
): string {
  if (answer === null || answer === undefined) return 'Sin responder';

  switch (question.type) {
    case QuestionType.MULTIPLE_CHOICE: {
      const opt = question.options?.find(
        (o) => o.id === answer || o.text === answer
      );
      return opt ? opt.text : String(answer);
    }

    case QuestionType.DRAG_AND_DROP: {
      const userMap = answer as Record<string, string>;
      return (question.dropTargets || [])
        .map((target) => {
          const itemId = userMap[target.id];
          const item = question.dragItems?.find((d) => d.id === itemId);
          return `[${item ? item.text : '—'} → ${target.text}]`;
        })
        .join(' | ');
    }

    case QuestionType.DRAG_THE_WORDS: {
      const userMap = answer as Record<string, string>;
      const keys = Object.keys(question.dragWordsCorrect || {}).sort();
      return keys.map((k, i) => `(${i + 1}) ${userMap[k] || '—'}`).join(', ');
    }

    case QuestionType.FILL_IN_THE_BLANK: {
      const userMap = answer as Record<string, string>;
      return (question.fillBlanksGroups || [])
        .map((g, i) => `(${i + 1}) ${userMap[g.id] || '—'}`)
        .join(', ');
    }

    case QuestionType.SORT_PARAGRAPHS: {
      const order = Array.isArray(answer) ? (answer as string[]) : [];
      return order
        .map((id, i) => {
          const p = question.paragraphs?.find((item) => item.id === id);
          return `${i + 1}. ${p ? p.title : id}`;
        })
        .join(' → ');
    }

    case QuestionType.MARK_THE_WORDS: {
      const indices = Array.isArray(answer) ? (answer as number[]) : [];
      const tokens = question.markWordsTokens || [];
      if (indices.length === 0) return 'Ninguna palabra marcada';
      return indices
        .sort((a, b) => a - b)
        .map((idx) => tokens[idx]?.text || '')
        .filter(Boolean)
        .join(', ');
    }

    case QuestionType.OPEN_ENDED: {
      return typeof answer === 'string' && answer.trim().length > 0
        ? answer.trim()
        : 'Sin respuesta escrita';
    }

    default:
      return String(answer);
  }
}
