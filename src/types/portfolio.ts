export type PageId = 'about' | 'skills' | 'projects' | 'reflection';

export interface ProfileData {
  fullName: string;
  studentId: string;
  className: string;
  university: string;
  major: string;
  semester: string;
  courseName: string;
  email: string;
  headline: string;
  bio: string;
  interests: string[];
  learningGoals: string[];
  portfolioGoals: string[];
  careerDirection: string;
}

export interface ReportFile {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  addedAt: string;
  blobKey: string;
}

export interface EvidenceImage {
  id: string;
  caption: string;
  alt: string;
  dataUrl?: string;
  blobKey?: string;
  isSamplePlaceholder?: boolean;
  sampleType?:
    | 'folder-tree'
    | 'search-results'
    | 'prompt-diff'
    | 'kanban-board'
    | 'ai-media'
    | 'ethics-policy';
}

export interface ExternalLinkItem {
  id: string;
  label: string;
  kind: 'Drive' | 'PDF' | 'Video' | 'Canva' | 'Notion' | 'Web';
  url: string;
  note?: string;
}

export type HighlightSection =
  | {
      type: 'tree';
      title: string;
      caption: string;
      treeText: string;
      notes: string[];
    }
  | {
      type: 'table';
      title: string;
      caption: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'prompt-compare';
      title: string;
      beforeLabel: string;
      beforePrompt: string;
      beforeOutput: string;
      afterLabel: string;
      afterPrompt: string;
      afterOutput: string;
      insight: string;
    }
  | {
      type: 'steps';
      title: string;
      caption: string;
      items: { step: string; title: string; detail: string; tool?: string }[];
    }
  | {
      type: 'principles';
      title: string;
      caption: string;
      items: {
        number: string;
        title: string;
        rule: string;
        policyLink: string;
        solution: string;
      }[];
    }
  | {
      type: 'text-list';
      title: string;
      caption?: string;
      items: { heading: string; body: string }[];
    };

export interface ProjectReport {
  id: string;
  index: number;
  code: string;
  chapterTitle: string;
  shortTitle: string;
  fullTitle: string;
  cartridgeColor: 'lime' | 'cyan' | 'coral' | 'amber' | 'violet' | 'emerald' | 'indigo';
  subtitle: string;
  completedDate: string;
  reportLabel: string;
  objective: string;
  processSummary: string;
  keyTakeaway: string;
  highlights: HighlightSection[];
  reportFiles: ReportFile[];
  evidenceImages: EvidenceImage[];
  externalLinks: ExternalLinkItem[];
}

export interface ReflectionData {
  heroTitle: string;
  experience: string;
  skillsLearned: { chapter: string; skill: string; application: string }[];
  proudestMoment: string;
  challenges: string;
  growthAnalysis: string;
  futurePlan: string[];
}

export interface PortfolioData {
  profile: ProfileData;
  projects: ProjectReport[];
  reflection: ReflectionData;
  updatedAt: string;
}
