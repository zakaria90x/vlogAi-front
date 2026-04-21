import { useState } from 'react';
import { Scissors, Music, Files as Subtitles, Eye, Film, Rocket, ChevronDown } from 'lucide-react';
import { useProjectStore } from '../store/useProjectStore';
import type { Modules as ModulesState } from '../types';

type Module = {
  key: keyof ModulesState | 'shortFactory' | 'launchPad';
  icon: typeof Scissors;
  name: string;
  category: string;
  color: string;
  accentBg: string;
  description: string;
  models: string[];
  settings: Array<{ label: string; options: string[] }>;
};

const MODULES: Module[] = [
  {
    key: 'smartCut',
    icon: Scissors,
    name: 'Smart Cut',
    category: 'Montage',
    color: 'text-amber-400',
    accentBg: 'bg-amber-400/15',
    description:
      'Coupe automatiquement les silences et les mots parasites pour un rythme dynamique.',
    models: ['Pyannote', 'Demucs', 'Claude API'],
    settings: [
      { label: 'Seuil silence', options: ['>1s', '>2s', '>3s'] },
      { label: 'Filler words', options: ['FR+EN', 'FR', 'Off'] },
      { label: 'Mode', options: ['Suggérer', 'Auto'] },
    ],
  },
  {
    key: 'moodSync',
    icon: Music,
    name: 'MoodSync',
    category: 'Audio',
    color: 'text-orange-400',
    accentBg: 'bg-orange-400/15',
    description: "Musique générée ou choisie pour matcher l'émotion de chaque scène.",
    models: ['MusicGen', 'AudioCraft', 'FMA'],
    settings: [
      { label: 'Source', options: ['Génération IA', 'Bibliothèque', 'Mixte'] },
      { label: 'Sync beats', options: ['Auto', 'Manuel'] },
    ],
  },
  {
    key: 'subtitles',
    icon: Subtitles,
    name: 'GlobalSubs',
    category: 'Sous-titres',
    color: 'text-accent',
    accentBg: 'bg-accent/15',
    description: 'Transcription ultra-précise multilingue avec alignement parfait mot par mot.',
    models: ['Qwen3-ASR', 'WhisperX', 'Pyannote'],
    settings: [
      { label: 'Modèle', options: ['Qwen3-ASR', 'WhisperX Large', 'Distil-Whisper'] },
      { label: 'Langues', options: ['FR', 'EN', 'JA', 'ES', 'DE', 'PT', 'AR'] },
    ],
  },
  {
    key: 'eyeContact',
    icon: Eye,
    name: 'Eye Contact',
    category: 'Vision',
    color: 'text-sky-400',
    accentBg: 'bg-sky-400/15',
    description: 'Corrige le regard pour que vous regardiez toujours la caméra.',
    models: ['Vision custom', 'ONNX'],
    settings: [{ label: 'Intensité', options: ['Subtile', 'Standard', 'Max'] }],
  },
  {
    key: 'shortFactory',
    icon: Film,
    name: 'ShortFactory',
    category: 'Viral',
    color: 'text-success',
    accentBg: 'bg-success/15',
    description: 'Détecte les moments viraux et produit des clips verticaux avec hooks IA.',
    models: ['Claude API', 'Wan 2.1', 'VideoLingo'],
    settings: [
      { label: 'Nb clips', options: ['5', '10', '15'] },
      { label: 'Format', options: ['9:16', '1:1', '4:5'] },
      { label: 'Caption style', options: ['Dynamic', 'Minimal', 'Bold'] },
    ],
  },
  {
    key: 'launchPad',
    icon: Rocket,
    name: 'LaunchPad',
    category: 'SEO',
    color: 'text-accent2',
    accentBg: 'bg-accent2/15',
    description: 'Génère titre, description, tags et miniatures optimisés pour le CTR.',
    models: ['Claude API', 'FLUX.1', 'LLaMA 3.3'],
    settings: [
      { label: 'Langue SEO', options: ['FR', 'EN', 'Bilingue'] },
      { label: 'Miniatures', options: ['3', '5'] },
    ],
  },
];

export function ModulesPage() {
  const modules = useProjectStore((s) => s.modules);
  const toggleModule = useProjectStore((s) => s.toggleModule);
  const [expanded, setExpanded] = useState<string | null>('smartCut');
  const [settings, setSettings] = useState<Record<string, Record<string, string>>>({});

  const setSetting = (modKey: string, label: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [modKey]: { ...(prev[modKey] ?? {}), [label]: value },
    }));
  };

  const getOn = (key: Module['key']): boolean => {
    if (key in modules) return modules[key as keyof ModulesState];
    return true;
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Modules IA</h1>
        <p className="text-muted mt-1">Stack 100% Open Source & Gratuit</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {MODULES.map((m) => {
          const Icon = m.icon;
          const on = getOn(m.key);
          const isOpen = expanded === m.key;
          const isSwitchable = m.key in modules;
          return (
            <div
              key={m.key}
              className="glass rounded-2xl border border-border overflow-hidden transition hover:border-border/80"
            >
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${m.accentBg} ${m.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display text-lg font-bold leading-tight">{m.name}</div>
                      <span className="text-[10px] uppercase tracking-wider text-muted font-bold">
                        {m.category}
                      </span>
                    </div>
                  </div>
                  {isSwitchable ? (
                    <button
                      onClick={() => toggleModule(m.key as keyof ModulesState)}
                      className={`w-11 h-6 rounded-full relative transition ${
                        on ? 'bg-accent' : 'bg-border'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition ${
                          on ? 'left-[22px]' : 'left-0.5'
                        }`}
                      />
                    </button>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-1 rounded bg-success/15 text-success uppercase tracking-wider">
                      Toujours actif
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted leading-relaxed mb-3">{m.description}</p>
                <button
                  onClick={() => setExpanded(isOpen ? null : m.key)}
                  className="w-full flex items-center justify-between rounded-lg bg-surface2/60 border border-border/60 px-3 py-2 text-xs text-muted hover:text-text transition"
                >
                  <span>{m.models.length} modèles IA</span>
                  <ChevronDown
                    className={`w-4 h-4 transition ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="mt-3 flex flex-wrap gap-1.5 fade-in">
                    {m.models.map((mod) => (
                      <span
                        key={mod}
                        className="text-[10px] font-mono px-2 py-1 rounded bg-surface2 border border-border text-muted"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {isOpen && (
                <div className="border-t border-border bg-surface2/40 p-4 space-y-2 fade-in">
                  {m.settings.map((s) => {
                    const cur =
                      settings[m.key]?.[s.label] ?? s.options[0];
                    return (
                      <div
                        key={s.label}
                        className="flex items-center justify-between gap-3"
                      >
                        <span className="text-xs text-muted">{s.label}</span>
                        <select
                          value={cur}
                          onChange={(e) => setSetting(m.key, s.label, e.target.value)}
                          className="bg-surface border border-border rounded-md px-2.5 py-1 text-xs text-text focus:border-accent outline-none"
                        >
                          {s.options.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
