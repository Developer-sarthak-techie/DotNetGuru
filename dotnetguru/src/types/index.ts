export type Category =
  | "fundamentals"
  | "architecture"
  | "data-access"
  | "web-api"
  | "security"
  | "performance"
  | "patterns"
  | "async"
  | "testing"
  | "cloud";

export type Difficulty = "beginner" | "intermediate" | "advanced" | "expert";

export interface CodeExample {
  title: string;
  language: string;
  code: string;
  description?: string;
}

export interface InterviewQuestion {
  question: string;
  answer: string;
  level: Difficulty;
  tags?: string[];
}

export interface Topic {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Category;
  difficulty: Difficulty;
  icon: string;
  color: string;
  glowColor: string;
  tags: string[];
  estimatedReadTime: number;
  definition: string;
  deepExplanation: string;
  realWorldExample: {
    scenario: string;
    explanation: string;
  };
  codeExamples: CodeExample[];
  commonMistakes: string[];
  interviewQuestions: InterviewQuestion[];
  proTips: string[];
  relatedTopics: string[];
}

export interface BookmarkState {
  bookmarkedTopics: string[];
  toggleBookmark: (topicId: string) => void;
  isBookmarked: (topicId: string) => boolean;
}

export interface FilterState {
  selectedCategory: Category | "all";
  selectedDifficulty: Difficulty | "all";
  searchQuery: string;
}
