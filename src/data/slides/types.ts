export interface SlideItem {
  id: number;
  title: string;
  subtitle?: string;
  bullets: string[];
  diagramMermaid?: string;
  hasCode?: boolean;
  jsCode?: string;
  tsCode?: string;
  codeExplanation?: string;
  instructorNote?: string;
}

export interface ChapterSlides {
  chapterId: string;
  chapterNumber: number;
  titleTh: string;
  titleEn: string;
  weekRange: string;
  description: string;
  totalSlides: number;
  slides: SlideItem[];
}
