export type LanguageCode = "es" | "fr" | "ja" | "ko" | "de" | "zh";

export interface SupportedLanguage {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flagEmoji: string;
  learnerCount: string;
}

export interface LearningUnit {
  id: string;
  languageCode: LanguageCode;
  order: number;
  title: string;
  description: string;
}

export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  pronunciation: string;
}

export interface LessonPhrase {
  id: string;
  text: string;
  translation: string;
  pronunciation: string;
}

export type LessonActivity =
  | {
      id: string;
      type: "multiple-choice";
      prompt: string;
      choices: string[];
      correctAnswer: string;
    }
  | {
      id: string;
      type: "speak";
      prompt: string;
      phraseId: string;
    };

export interface AiTeacherPrompt {
  modality: "audio";
  scenario: string;
  systemPrompt: string;
  openingLine: string;
}

export interface LearningLesson {
  id: string;
  unitId: string;
  languageCode: LanguageCode;
  order: number;
  title: string;
  description: string;
  goal: string;
  activities: LessonActivity[];
  vocabulary: VocabularyItem[];
  phrases: LessonPhrase[];
  aiTeacherPrompt: AiTeacherPrompt;
}