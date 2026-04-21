import { useEffect, useState } from 'react';
import { RefreshCw, Download, Flame, Check, Loader2, X } from 'lucide-react';
import { useProjectStore } from '../store/useProjectStore';
import { apiService } from '../services/api';
import { toast } from '../store/useToastStore';

function fmt(t: number) {
  const m = Math.floor(t / 60).toString().padStart(2, '0');
  const s = Math.floor(t % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

const HOOK_COLORS: Record<string, string> = {
  'Hook émotionnel': 'bg-pink-500/20 text-pink-300',
  'Curiosité gap': 'bg-accent/20 text-accent',
  Surprise: 'bg-accent2/20 text-accent2',
  Révélation: 'bg-success/20 text-success',
  Contraste: 'bg-cyan-500/20 text-cyan-300',
};

export function ShortsPage() {
  const { shorts, projectName, videoFileName, transcription, videoDuration, setShorts, selectShort } =
    useProjectStore();
  const [loading, setLoading] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [format, setFormat] = useState('YouTube Shorts');

  const detect = async () => {
    setLoading(true);
    try {
      const res = await apiService.getShorts(transcription, videoDuration, videoFileName || '');
      setShorts(res.shorts.map((s) => ({ ...s, selected: false })));
      toast.success(`${res.shorts.length} clips viraux détectés`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (shorts.length === 0) detect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedShorts = shorts.filter((s) => s.selected);
  const score = (v: number) =>
    v >= 90 ? 'bg-red-500 text-white' : v >= 75 ? 'bg-orange-500 text-white' : v >= 60 ? 'bg-yellow-500 text-bg' : 'bg-surface text-muted';

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">ShortFactory</h1>
          <p className="text-muted mt-1">Clips viraux IA • Score de viralité</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs px-3 py-1.5 rounded-full bg-surface2 border border-border">
            <span className="text-muted">Projet</span>{' '}
            <span className="font-semibold">{projectName}</span>
          </span>
          <span className="text-xs px-3 py-1.5 rounded-full bg-surface2 border border-border">
            <span className="text-muted">Rushs</span>{' '}
            <span className="font-semibold">{videoFileName ? 1 : 0}</span>
          </span>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={detect}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface2 border border-border hover:border-accent/60 text-sm font-semibold transition disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Re-détecter
        </button>
        <button
          onClick={() => {
            if (selectedShorts.length === 0) {
              toast.warning('Sélectionnez au moins un clip');
              return;
            }
            setExportOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-accent to-accent/80 hover:opacity-90 text-white text-sm font-semibold transition shadow-lg shadow-accent/20"
        >
          <Download className="w-4 h-4" />
          Exporter sélection ({selectedShorts.length})
        </button>
      </div>

      {loading && shorts.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface/80 p-10 flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
          <div className="text-sm text-muted">Détection des moments viraux...</div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {shorts.map((s) => (
            <button
              key={s.id}
              onClick={() => selectShort(s.id)}
              className={`group relative aspect-[9/16] rounded-2xl overflow-hidden border-2 transition text-left ${
                s.selected ? 'border-accent shadow-xl shadow-accent/20' : 'border-border hover:border-border/80'
              }`}
              style={{ background: s.color }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80" />
              <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-black/60 text-white text-[10px] font-mono backdrop-blur">
                {fmt(s.duration)}
              </div>
              <div
                className={`absolute top-2 right-2 px-2 py-1 rounded-md text-[10px] font-bold inline-flex items-center gap-1 ${score(
                  s.viralScore
                )}`}
              >
                <Flame className="w-3 h-3" />
                {s.viralScore}%
              </div>
              <div
                className={`absolute bottom-[85px] right-2 w-6 h-6 rounded-md flex items-center justify-center transition ${
                  s.selected ? 'bg-accent text-white' : 'bg-black/60 text-white/50 group-hover:text-white'
                }`}
              >
                {s.selected && <Check className="w-4 h-4" />}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                <div className="font-display font-bold text-sm leading-tight mb-1.5 line-clamp-2">
                  {s.title}
                </div>
                <div
                  className={`inline-block text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded mb-1 ${
                    HOOK_COLORS[s.hookType] ?? 'bg-accent/20 text-accent'
                  }`}
                >
                  {s.hookType}
                </div>
                <div className="text-[11px] italic text-white/80 line-clamp-1">
                  "{s.hookText}"
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {exportOpen && (
        <div
          className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 fade-in"
          onClick={() => setExportOpen(false)}
        >
          <div
            className="glass rounded-2xl border border-border max-w-md w-full p-6 slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl font-bold">Exporter {selectedShorts.length} clips</h3>
              <button
                onClick={() => setExportOpen(false)}
                className="text-muted hover:text-text transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 mb-4 max-h-48 overflow-auto scrollbar-thin">
              {selectedShorts.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-lg bg-surface2/60 border border-border/60 p-2"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-12 rounded-md shrink-0"
                      style={{ background: s.color }}
                    />
                    <div>
                      <div className="text-xs font-semibold">{s.title}</div>
                      <div className="text-[10px] font-mono text-muted">
                        {fmt(s.duration)} • {s.viralScore}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <label className="block text-xs text-muted mb-1">Format</label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="w-full bg-surface2 border border-border rounded-lg px-3 py-2 mb-4 text-sm focus:border-accent outline-none"
            >
              <option>YouTube Shorts</option>
              <option>Instagram Reels</option>
              <option>TikTok</option>
            </select>
            <button
              onClick={() => {
                toast.success(`Export ${format} lancé`);
                setExportOpen(false);
              }}
              className="w-full rounded-lg bg-accent hover:bg-accent/90 text-white font-semibold py-2.5 transition"
            >
              Télécharger
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
