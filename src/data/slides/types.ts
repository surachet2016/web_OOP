export interface UmlMember {
  visibility: '+' | '-' | '#';
  text: string;
  isStatic?: boolean;
}

export interface UmlClass {
  name: string;
  attributes: UmlMember[];
  methods: UmlMember[];
}

export interface UmlRelation {
  kind: 'inheritance' | 'composition';
  parent: UmlClass;
  children: UmlClass[];
}

export interface SlideKeyPoint {
  title: string;
  description: string;
  example: string;
}

export interface SlideTool {
  name: string;
  tag: string;
  description: string;
  url?: string;
}

export interface SlideItem {
  id: number;
  title: string;
  subtitle?: string;
  bullets: string[];
  diagramMermaid?: string;
  uml?: UmlClass;
  umlRelation?: UmlRelation;
  umlSource?: string;
  keyPoints?: SlideKeyPoint[];
  tools?: SlideTool[];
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
