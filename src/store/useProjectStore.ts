import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Modules, SeoData, Short, Subtitle, Suggestion, Thumbnail } from '../types';

interface ProjectState {
  projectName: string;
  videoUrl: string | null;
  videoFileName: string | null;
  videoFileSize: number;
  videoDuration: number;

  transcription: string;
  subtitles: Subtitle[];
  suggestions: Suggestion[];
  shorts: Short[];
  seoData: SeoData | null;
  thumbnails: Thumbnail[];

  modules: Modules;

  isAnalyzing: boolean;
  analysisProgress: number;
  analysisStatus: string;
  hasSeenOnboarding: boolean;

  setProjectName: (name: string) => void;
  setVideo: (url: string | null, name: string | null, duration: number, fileSize?: number) => void;
  setVideoDuration: (duration: number) => void;
  setTranscription: (t: string, subs?: Subtitle[]) => void;
  setSuggestions: (s: Suggestion[]) => void;
  setShorts: (s: Short[]) => void;
  setSeoData: (s: SeoData | null) => void;
  setThumbnails: (t: Thumbnail[]) => void;

  toggleModule: (key: keyof Modules) => void;
  applySuggestion: (id: string) => void;
  dismissSuggestion: (id: string) => void;

  selectShort: (id: string) => void;
  selectThumbnail: (id: string) => void;

  setHasSeenOnboarding: (v: boolean) => void;
  setAnalyzing: (v: boolean, progress?: number, status?: string) => void;

  completionScore: () => number;
  reset: () => void;
}

const initialModules: Modules = {
  smartCut: true,
  subtitles: true,
  moodSync: false,
  eyeContact: false,
};

const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      projectName: 'Mon Vlog',
      videoUrl: null,
      videoFileName: null,
      videoFileSize: 0,
      videoDuration: 0,

      transcription: '',
      subtitles: [],
      suggestions: [],
      shorts: [],
      seoData: null,
      thumbnails: [],

      modules: initialModules,

      isAnalyzing: false,
      analysisProgress: 0,
      analysisStatus: '',
      hasSeenOnboarding: false,

      setProjectName: (name) => set({ projectName: name }),
      setVideo: (url, name, duration, fileSize = 0) =>
        set({
          videoUrl: url,
          videoFileName: name,
          videoFileSize: fileSize,
          videoDuration: duration,
          projectName: name ? name.replace(/\.[^.]+$/, '') : get().projectName,
        }),
      setVideoDuration: (duration) => set({ videoDuration: duration }),
      setTranscription: (t, subs) => set({ transcription: t, subtitles: subs ?? get().subtitles }),
      setSuggestions: (s) => set({ suggestions: s }),
      setShorts: (s) => set({ shorts: s }),
      setSeoData: (s) => set({ seoData: s }),
      setThumbnails: (t) => set({ thumbnails: t }),

      toggleModule: (key) =>
        set((st) => ({ modules: { ...st.modules, [key]: !st.modules[key] } })),

      applySuggestion: (id) =>
        set((st) => ({
          suggestions: st.suggestions.map((s) => (s.id === id ? { ...s, applied: true } : s)),
        })),
      dismissSuggestion: (id) =>
        set((st) => ({
          suggestions: st.suggestions.map((s) => (s.id === id ? { ...s, dismissed: true } : s)),
        })),

      selectShort: (id) =>
        set((st) => ({
          shorts: st.shorts.map((s) => (s.id === id ? { ...s, selected: !s.selected } : s)),
        })),
      selectThumbnail: (id) =>
        set((st) => ({
          thumbnails: st.thumbnails.map((t) =>
            t.id === id ? { ...t, selected: true } : { ...t, selected: false }
          ),
        })),

      setHasSeenOnboarding: (v) => set({ hasSeenOnboarding: v }),
      setAnalyzing: (v, progress = 0, status = '') =>
        set({ isAnalyzing: v, analysisProgress: progress, analysisStatus: status }),

      completionScore: () => {
        const st = get();
        let score = 0;
        if (st.videoUrl) score += 20;
        if (st.transcription) score += 20;
        if (st.suggestions.some((s) => s.applied)) score += 20;
        if (st.shorts.some((s) => s.selected)) score += 20;
        if (st.seoData) score += 20;
        return score;
      },

      reset: () =>
        set({
          projectName: 'Mon Vlog',
          videoUrl: null,
          videoFileName: null,
          videoFileSize: 0,
          videoDuration: 0,
          transcription: '',
          subtitles: [],
          suggestions: [],
          shorts: [],
          seoData: null,
          thumbnails: [],
          modules: initialModules,
          isAnalyzing: false,
          analysisProgress: 0,
          analysisStatus: '',
        }),
    }),
    {
      name: 'vlogai-project',
      partialize: (s) => ({
        projectName: s.projectName,
        videoFileName: s.videoFileName,
        videoFileSize: s.videoFileSize,
        videoDuration: s.videoDuration,
        transcription: s.transcription,
        subtitles: s.subtitles,
        suggestions: s.suggestions,
        shorts: s.shorts,
        seoData: s.seoData,
        thumbnails: s.thumbnails,
        modules: s.modules,
        hasSeenOnboarding: s.hasSeenOnboarding,
      }),
    }
  )
);


export { useProjectStore }