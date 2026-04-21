export interface Subtitle {
  start: number;
  end: number;
  text: string;
}

export interface Suggestion {
  id: string;
  type: 'cut' | 'music' | 'subtitle' | 'transition' | 'color';
  title: string;
  description: string;
  confidence: number;
  timestamp: number;
  applied: boolean;
  dismissed?: boolean;
}

export type HookType = 'Hook émotionnel' | 'Curiosité gap' | 'Surprise' | 'Révélation' | 'Contraste';

export interface Short {
  id: string;
  start: number;
  end: number;
  duration: number;
  title: string;
  hookType: HookType;
  hookText: string;
  viralScore: number;
  selected: boolean;
  color: string;
}

export interface SeoData {
  title: string;
  description: string;
  tags: string[];
  seoScore: number;
}

export interface Thumbnail {
  id: string;
  style: string;
  ctrScore: number;
  selected: boolean;
  gradient: string;
}

export interface Modules {
  smartCut: boolean;
  subtitles: boolean;
  moodSync: boolean;
  eyeContact: boolean;
}

export type ToastType = 'success' | 'error' | 'info' | 'warning';
export interface Toast {
  id: string;
  type: ToastType;
  message: string;
}
