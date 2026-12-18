export interface ClinicItem {
  id: string;
  tag: string;
  symptom: string;
  badges: string[];
  explanation: string;
  prompt: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface PyramidLayer {
  level: number;
  layer: string;
  priority: string;
  title: string;
  subtitle: string;
  description: string;
  quote: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface LadderLevel {
  level: string;
  scale: string;
  title: string;
  description: string;
  tools: string;
}

export interface HomeData {
  clinic: ClinicItem[];
  pyramid: PyramidLayer[];
  ladder: LadderLevel[];
}

export interface ArticlePrompt {
  title: string;
  prompt: string;
  note: string;
}

export interface BilingualQuote {
  en: string;
  zh: string;
  timestamp?: string;
  url?: string;
}

export interface ArticleItem {
  slug: string;
  title: string;
  titleEn: string;
  date: string;
  likes: string;
  views: string;
  sourceUrl: string;
  thesis: string;
  takeaways: string[];
  prompts: ArticlePrompt[];
  quotes: BilingualQuote[];
  concepts: string[];
}

export interface PromptItem {
  slug: string;
  title: string;
  titleEn: string;
  category: string;
  date: string;
  likes: string;
  likesNum: number;
  views: string;
  summary: string;
  promptBoxLabel: string;
  verbatim: string;
  useCase: string;
  insight: string;
  fullOriginal: string;
  sourceUrl: string;
}

export interface InterviewMetric {
  label: string;
  value: string;
  note: string;
}

export interface InterviewInsight {
  heading: string;
  timestamp: string;
  url: string;
  text: string;
}

export interface InterviewItem {
  slug: string;
  title: string;
  titleEn: string;
  format: string;
  channel: string;
  date: string;
  duration: string;
  speakers: string;
  sourceUrl: string;
  summary: string;
  metrics: InterviewMetric[];
  insights: InterviewInsight[];
  quotes: BilingualQuote[];
  topics: string[];
}

export interface PstackInstallBlock {
  title: string;
  codeBlocks: string[];
  paragraphs: string[];
  copyables: { code: string; context: string }[];
}

export interface PstackSkill {
  name: string;
  filePath: string;
  tagline: string;
  description: string;
  usage: string;
}

export interface PstackPrinciple {
  category: string;
  nameEn: string;
  nameZh: string;
  description: string;
  prompt: string;
}

export interface PstackOvernightSection {
  title: string;
  desc: string;
  items: string[];
  code: string;
}

export interface PstackLadderStep {
  step: number;
  title: string;
  desc: string;
  code: string;
}

export interface PstackPitfall {
  title: string;
  desc: string;
}

export interface PstackData {
  installBlocks: PstackInstallBlock[];
  skills: PstackSkill[];
  principles: PstackPrinciple[];
  overnightSections: PstackOvernightSection[];
  ladderSteps: PstackLadderStep[];
  pitfalls: PstackPitfall[];
}

export interface GrovePillar {
  id: string;
  index: number;
  title: string;
  paragraphs: string[];
  bullets: string[];
  quote: string;
  prompt: string;
}

export interface GroveTrm {
  title: string;
  desc: string;
  bullets: string[];
}

export interface GroveChapter {
  chNum: string;
  tag: string;
  titleZh: string;
  titleEn: string;
  desc: string;
}

export interface GrovePart {
  partTitle: string;
  chapters: GroveChapter[];
}

export interface GroveData {
  intro: string;
  pillars: GrovePillar[];
  trm: GroveTrm[];
  parts: GrovePart[];
}

export interface GlossaryItem {
  term: string;
  zh: string;
  definition: string;
  domain: string;
}

export interface FactItem {
  value: string;
  label: string;
  note: string;
  linkLabel: string;
  url: string;
}

export interface FactGroup {
  source: string;
  items: FactItem[];
}

export interface SourceLink {
  text: string;
  url: string;
  context: string;
}

export interface SourceSection {
  title: string;
  links: SourceLink[];
}
