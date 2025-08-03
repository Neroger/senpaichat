// src/types/languages.ts

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  rtl?: boolean; // Sağdan sola yazılan diller için
}

export interface LearningPath {
  id: string;
  fromLanguage: string;
  toLanguage: string;
  level: LanguageLevel;
  totalLessons: number;
  completedLessons: number;
  currentStreak: number;
  startDate: Date;
  lastActiveDate: Date;
}

export enum LanguageLevel {
  A1 = 'A1', // Beginner
  A2 = 'A2', // Elementary  
  B1 = 'B1', // Intermediate
  B2 = 'B2', // Upper Intermediate
  C1 = 'C1', // Advanced
  C2 = 'C2'  // Proficient
}

export const supportedLanguages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', rtl: true },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' }
];

export interface Curriculum {
  languageCode: string;
  level: LanguageLevel;
  modules: Module[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
  requiredXP: number;
  category: ModuleCategory;
}

export enum ModuleCategory {
  BASICS = 'basics',
  GRAMMAR = 'grammar',
  VOCABULARY = 'vocabulary',
  CONVERSATION = 'conversation',
  BUSINESS = 'business',
  CULTURE = 'culture',
  EXAM_PREP = 'exam_prep'
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  type: LessonType;
  duration: number; // minutes
  xpReward: number;
  goldReward: number;
  content: LessonContent;
  prerequisites?: string[];
}

export enum LessonType {
  DIALOGUE = 'dialogue',
  GRAMMAR = 'grammar',
  VOCABULARY = 'vocabulary',
  LISTENING = 'listening',
  SPEAKING = 'speaking',
  WRITING = 'writing',
  READING = 'reading',
  QUIZ = 'quiz'
}

export interface LessonContent {
  introduction?: string;
  mainContent: any; // Ders tipine göre değişir
  exercises: Exercise[];
  summary?: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation?: string;
  points: number;
  timeLimit?: number; // seconds
}

export enum ExerciseType {
  MULTIPLE_CHOICE = 'multiple_choice',
  FILL_IN_BLANK = 'fill_in_blank',
  TRANSLATION = 'translation',
  SPEAKING = 'speaking',
  MATCHING = 'matching',
  REORDER = 'reorder',
  TRUE_FALSE = 'true_false'
}