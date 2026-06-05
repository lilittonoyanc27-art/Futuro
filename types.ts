/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TheorySection {
  id: number;
  title: string;
  subtitle?: string;
  markdownContent: string;
  category: 'intro' | 'conjugation' | 'examples' | 'irregular' | 'comparison' | 'perfecto' | 'summary' | 'exercises';
}

export interface ConjugationRow {
  pronoun: string;
  spanish: string;
  armenian: string;
}

export interface VerbInfo {
  infinitive: string;
  translation: string;
  regular: boolean;
  stem?: string; // for irregular verbs, e.g. "tendr"
  conjugations: ConjugationRow[];
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'word-order' | 'stem-builder';
  prompt: string; // Armenian or description
  context?: string; // additional context if any
  correctAnswer: string;
  options: string[]; // for multiple choice or word fragments
  explanation?: string;
}

export interface GameMode {
  id: string;
  name: string;
  description: string;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface UserStats {
  score: number;
  streak: number;
  completedSections: number[];
  highScores: Record<string, number>;
  lastPlayed: string;
}
