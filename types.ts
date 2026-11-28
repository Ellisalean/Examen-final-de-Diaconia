export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  DRAG_AND_DROP = 'DRAG_AND_DROP',
  DRAG_THE_WORDS = 'DRAG_THE_WORDS',
  FILL_IN_THE_BLANK = 'FILL_IN_THE_BLANK',
  SORT_PARAGRAPHS = 'SORT_PARAGRAPHS',
  MARK_THE_WORDS = 'MARK_THE_WORDS',
  OPEN_ENDED = 'OPEN_ENDED',
}

export interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface DragItem {
  id: string;
  text: string;
}

export interface DropTarget {
  id: string;
  text: string;
}

export interface BlankOptionGroup {
  id: string;
  options: string[];
  correctAnswer: string;
}

export interface SortParagraphItem {
  id: string;
  title: string;
  text: string;
  correctOrder: number; // 0-indexed target position
}

export interface MarkWordToken {
  text: string;
  isTarget: boolean;
  punctuationAfter?: string;
}

export interface EssayCriterion {
  id: string;
  label: string;
  description: string;
  keywords: string[];
}

export interface Question {
  id: number;
  type: QuestionType;
  chapter: string;
  typeLabel: string;
  questionText: string;
  instruction?: string;
  image?: string;
  imageCaption?: string;
  points: number;
  explanation: string;

  // MULTIPLE_CHOICE
  options?: Option[];

  // DRAG_AND_DROP
  dragItems?: DragItem[];
  dropTargets?: DropTarget[];
  correctMapping?: Record<string, string>; // targetId -> dragItemId

  // DRAG_THE_WORDS
  // Template uses {{0}}, {{1}}, {{2}} placeholders
  dragWordsTemplate?: string;
  dragWordsBank?: string[];
  dragWordsCorrect?: Record<string, string>; // "0" -> "siervo"

  // FILL_IN_THE_BLANK (with suggested options to remove ambiguity)
  // Template uses {{0}}, {{1}}, {{2}} placeholders
  fillBlanksTemplate?: string;
  fillBlanksGroups?: BlankOptionGroup[];

  // SORT_PARAGRAPHS
  paragraphs?: SortParagraphItem[];

  // MARK_THE_WORDS
  markWordsPromptHint?: string;
  markWordsTokens?: MarkWordToken[];

  // OPEN_ENDED (Mini-Essay, max 500 chars with structured rubric feedback)
  maxLength?: number;
  minLength?: number;
  rubricCriteria?: EssayCriterion[];
  modelAnswer?: string;
}

export type UserAnswer =
  | string
  | string[]
  | number[]
  | Record<string, string>
  | null;

export interface EssayCriterionResult {
  criterionId: string;
  label: string;
  description: string;
  met: boolean;
}

export interface QuestionEvaluation {
  earnedPoints: number;
  maxPoints: number;
  status: 'correct' | 'partial' | 'incorrect';
  correctCount?: number;
  totalCount?: number;
  essayBreakdown?: EssayCriterionResult[];
  essayTooShort?: boolean;
}
