import { Youtube, Instagram, Video, Linkedin, FileVideo, Film, ArrowRight } from 'lucide-react';
import { toast } from '../store/useToastStore';

const PLATFORMS = [
  { name: 'YouTube', icon: Youtube, format: 'MP4 1080p / 4K • H.264', color: 'text-red-500', bg: 'bg-red-500/10' },
  { name: 'YouTube Shorts', icon: Film, format: 'Vertical 9:16 • 60s max', color: 'text-red-400', bg: 'bg-red-400/10' },
  { name: 'Instagram Reels', icon: Instagram, format: 'Vertical 9:16 • 90s max', color: 'text-pink-400', bg: 'bg-pink-400/10' },
  { name: 'TikTok', icon: Video, format: 'Vertical 9:16 • 10min max', color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
  { name: 'LinkedIn', icon: Linkedin, format: 'Horizontal 16:9 • 10min', color: 'text-sky-400', bg: 'bg-sky-400/10' },
  { name: 'Fichiers bruts', icon: FileVideo, format: 'ZIP • sources + sous-titres', color: 'text-accent2', bg: 'bg-accent2/10' },
];

export function ExportPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Exporter</h1>
        <p className="text-muted mt-1">Distribution multiplateforme</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {PLATFORMS.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.name}
              className="glass rounded-2xl border border-border p-5 flex flex-col gap-4 hover:border-accent/40 transition group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${p.bg} ${p.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">{p.name}</div>
                <div className="text-xs text-muted mt-0.5">{p.format}</div>
              </div>
              <button
                onClick={() => toast.success(`Export ${p.name} lancé`)}
                className="mt-auto inline-flex items-center justify-center gap-1 rounded-lg bg-surface2 border border-border text-sm font-semibold py-2 hover:bg-accent hover:border-accent hover:text-white transition"
              >
                Exporter
                <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
