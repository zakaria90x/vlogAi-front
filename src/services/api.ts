import type { SeoData, Short, Subtitle, Suggestion } from '../types';
import { toast } from '../store/useToastStore';
import { demoSeo, demoShorts, demoSuggestions, demoTranscription } from './demoData';

const BASE_URL = import.meta.env.VITE_API_URL || 'https://vlogai-backend.onrender.com';

export interface TranscribeResponse {
  transcription: string;
  subtitles: Subtitle[];
}
export interface SuggestionsResponse {
  suggestions: Suggestion[];
}
export interface ShortsResponse {
  shorts: Short[];
}
export interface SEOResponse extends SeoData {}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    p.then((v) => {
      clearTimeout(t);
      resolve(v);
    }).catch((e) => {
      clearTimeout(t);
      reject(e);
    });
  });
}

async function tryFetch<T>(url: string, init: RequestInit, fallback: () => T): Promise<T> {
  try {
    const res = await withTimeout(fetch(url, init), 6000);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch {
    toast.info('Mode démo activé');
    return fallback();
  }
}

export const apiService = {
  async checkHealth(): Promise<boolean> {
    try {
      const res = await withTimeout(fetch(`${BASE_URL}/health`), 3000);
      return res.ok;
    } catch {
      return false;
    }
  },

  async transcribe(file: File): Promise<TranscribeResponse> {
    const fd = new FormData();
    fd.append('file', file);
    return tryFetch<TranscribeResponse>(
      `${BASE_URL}/api/transcribe`,
      { method: 'POST', body: fd },
      () => ({
        transcription: demoTranscription,
        subtitles: [
          { start: 0, end: 3, text: 'Salut tout le monde !' },
          { start: 3, end: 7, text: "Bienvenue dans ce nouveau vlog." },
          { start: 7, end: 12, text: "Aujourd'hui on fait un truc fou." },
        ],
      })
    );
  },

  async getSuggestions(
    transcription: string,
    duration: number,
    filename: string
  ): Promise<SuggestionsResponse> {
    return tryFetch<SuggestionsResponse>(
      `${BASE_URL}/api/suggestions`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcription, duration, filename }),
      },
      () => ({ suggestions: demoSuggestions() })
    );
  },

  async getShorts(
    transcription: string,
    duration: number,
    filename: string
  ): Promise<ShortsResponse> {
    return tryFetch<ShortsResponse>(
      `${BASE_URL}/api/shorts`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcription, duration, filename }),
      },
      () => ({ shorts: demoShorts() })
    );
  },

  async generateSEO(
    title: string,
    transcription: string,
    duration: number
  ): Promise<SEOResponse> {
    return tryFetch<SEOResponse>(
      `${BASE_URL}/api/seo`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, transcription, duration }),
      },
      () => demoSeo(title)
    );
  },
};
