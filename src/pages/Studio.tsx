import { useRef, useState } from 'react';
import { Upload, Sparkles, Scissors, Files as Subtitles, Music, Eye, Check, X, Film, Volume2, Pencil, Wand2 } from 'lucide-react';
import { useProjectStore } from '../store/useProjectStore';
import type { Modules } from '../types';
import { apiService } from '../services/api';
import { toast } from '../store/useToastStore';
import { VideoPlayer } from '../components/VideoPlayer';

const MODULE_ROWS: Array<{ key: keyof Modules; icon: typeof Scissors; title: string; desc: string }> = [
  { key: 'smartCut', icon: Scissors, title: 'Smart Cut', desc: 'Silences & filler words auto' },
  { key: 'subtitles', icon: Subtitles, title: 'Sous-titres', desc: 'Transcription multi-langue' },
  { key: 'moodSync', icon: Music, title: 'MoodSync', desc: 'Musique IA synchro émotions' },
  { key: 'eyeContact', icon: Eye, title: 'Eye Contact', desc: 'Regard caméra corrigé' },
];

function fmtTime(t: number) {
  const m = Math.floor(t / 60).toString().padStart(2, '0');
  const s = Math.floor(t % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function Studio() {
  const {
    projectName,
    setProjectName,
    videoUrl,
    videoFileName,
    videoFileSize,
    videoDuration,
    setVideo,
    setVideoDuration,
    transcription,
    suggestions,
    isAnalyzing,
    analysisProgress,
    analysisStatus,
    setAnalyzing,
    setTranscription,
    setSuggestions,
    applySuggestion,
    dismissSuggestion,
    modules,
    toggleModule,
  } = useProjectStore();

  const fileRef = useRef<HTMLInputElement | null>(null);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(projectName);

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setVideo(url, file.name, 0, file.size);
    toast.success('Vidéo importée');
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  const analyze = async () => {
    setAnalyzing(true, 5, 'Extraction audio...');
    const statuses = [
      'Extraction audio...',
      'Transcription en cours...',
      'Analyse IA...',
      'Génération des suggestions...',
    ];
    let i = 0;
    const interval = setInterval(() => {
      i++;
      const p = Math.min(85, 5 + i * 14);
      setAnalyzing(true, p, statuses[Math.min(i, statuses.length - 1)]);
    }, 600);

    try {
      const dummy = new File(['demo'], videoFileName || 'video.mp4');
      const tr = await apiService.transcribe(dummy);
      setTranscription(tr.transcription, tr.subtitles);
      const sug = await apiService.getSuggestions(tr.transcription, videoDuration, videoFileName || '');
      setSuggestions(sug.suggestions.map((s) => ({ ...s, applied: false, dismissed: false })));
      clearInterval(interval);
      setAnalyzing(false, 100, '');
      toast.success('Analyse terminée');
    } catch {
      clearInterval(interval);
      setAnalyzing(false, 0, '');
      toast.error('Erreur durant l\'analyse');
    }
  };

  const visibleSuggestions = suggestions.filter((s) => !s.dismissed);
  const pending = visibleSuggestions.filter((s) => !s.applied).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          {editingName ? (
            <input
              autoFocus
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              onBlur={() => {
                setProjectName(nameDraft.trim() || 'Mon Vlog');
                setEditingName(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
              }}
              className="bg-surface2 border border-accent/40 rounded-lg px-3 py-1.5 font-display text-2xl font-bold outline-none"
            />
          ) : (
            <button
              onClick={() => {
                setNameDraft(projectName);
                setEditingName(true);
              }}
              className="group flex items-center gap-2 text-left"
            >
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                {projectName}
              </h1>
              <Pencil className="w-4 h-4 text-muted group-hover:text-accent transition" />
            </button>
          )}
        </div>
        {videoFileName && (
          <div className="text-xs font-mono text-muted bg-surface2 border border-border rounded-full px-3 py-1">
            {videoFileName}
          </div>
        )}
      </div>

      {!videoUrl ? (
        <div
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileRef.current?.click()}
          className="cursor-pointer rounded-2xl border-2 border-dashed border-border hover:border-accent/60 bg-surface/60 hover:bg-surface2/60 transition py-16 px-6 flex flex-col items-center justify-center text-center gap-3"
        >
          <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
            <Upload className="w-7 h-7" />
          </div>
          <div>
            <div className="font-display text-xl font-bold">Glisse ta vidéo ici</div>
            <div className="text-sm text-muted mt-1">ou clique pour parcourir</div>
          </div>
          <div className="text-xs text-muted mt-2">MP4, MOV, MKV, WebM jusqu'à 10GB</div>
          <input
            ref={fileRef}
            type="file"
            accept="video/mp4,video/quicktime,video/x-matroska,video/webm"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
        </div>
      ) : (
        <>
          <VideoPlayer url={videoUrl} fileName={videoFileName ?? undefined} fileSize={videoFileSize} onDuration={setVideoDuration} />

          <div className="rounded-2xl border border-border bg-surface/80 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Film className="w-4 h-4 text-accent" />
                <span className="font-semibold text-sm">Timeline</span>
              </div>
              <div className="text-xs text-muted">
                {suggestions.filter((s) => s.applied).length} coupes IA appliquées
              </div>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Vidéo', color: 'from-accent/70 to-accent/40', icon: Film },
                { label: 'Audio', color: 'from-success/70 to-success/30', icon: Volume2 },
                { label: 'Musique', color: 'from-accent2/70 to-accent2/30', icon: Music },
                { label: 'Sous-titres', color: 'from-pink-500/70 to-pink-500/30', icon: Subtitles },
              ].map((tr) => (
                <div key={tr.label} className="flex items-center gap-3">
                  <div className="w-24 text-xs text-muted flex items-center gap-1.5 shrink-0">
                    <tr.icon className="w-3 h-3" />
                    {tr.label}
                  </div>
                  <div className="flex-1 h-7 rounded-md bg-surface2 overflow-hidden relative flex gap-0.5 p-0.5">
                    {[0.25, 0.35, 0.15, 0.2].map((w, i) => (
                      <div
                        key={i}
                        className={`h-full rounded bg-gradient-to-r ${tr.color}`}
                        style={{ width: `${w * 100}%` }}
                      />
                    ))}
                    <div className="absolute top-0 bottom-0 w-[2px] bg-accent left-[18%]" />
                  </div>
                  <div className="w-10 text-right text-[10px] font-mono text-muted">
                    {fmtTime(videoDuration)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {!isAnalyzing ? (
        <button
          onClick={analyze}
          disabled={!videoUrl && !transcription}
          className="group relative rounded-2xl bg-gradient-to-r from-accent to-accent2 hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed text-white font-display font-bold py-4 px-6 text-lg flex items-center justify-center gap-2 transition shadow-xl shadow-accent/20"
        >
          <Wand2 className="w-5 h-5" />
          Analyser avec l'IA
          <Sparkles className="w-4 h-4 opacity-80" />
        </button>
      ) : (
        <div className="rounded-2xl border border-accent/30 bg-accent/5 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-accent pulse-ring" />
              <span className="font-semibold">{analysisStatus}</span>
            </div>
            <span className="text-xs font-mono text-accent">{analysisProgress}%</span>
          </div>
          <div className="h-2 rounded-full bg-surface2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-accent2 transition-all"
              style={{ width: `${analysisProgress}%` }}
            />
          </div>
        </div>
      )}

      <section className="rounded-2xl border border-border bg-surface/80 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold">Outils IA</h2>
          <span className="text-xs text-muted">
            {Object.values(modules).filter(Boolean).length}/4 actifs
          </span>
        </div>
        <div className="space-y-2">
          {MODULE_ROWS.map((m) => {
            const on = modules[m.key];
            const Icon = m.icon;
            return (
              <div
                key={m.key}
                className="flex items-center justify-between gap-3 rounded-xl bg-surface2/60 border border-border/60 p-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      on ? 'bg-accent/20 text-accent' : 'bg-surface text-muted'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{m.title}</div>
                    <div className="text-[11px] text-muted">{m.desc}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-[10px] uppercase tracking-wider font-bold ${
                      on ? 'text-success' : 'text-muted'
                    }`}
                  >
                    {on ? 'Actif' : 'Inactif'}
                  </span>
                  <button
                    onClick={() => toggleModule(m.key)}
                    className={`w-10 h-[22px] rounded-full relative transition ${
                      on ? 'bg-accent' : 'bg-border'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-[18px] h-[18px] rounded-full bg-white transition ${
                        on ? 'left-[20px]' : 'left-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {visibleSuggestions.length > 0 && (
        <section className="rounded-2xl border border-border bg-surface/80 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold">Suggestions IA</h2>
            {pending > 0 && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/15 text-accent">
                {pending} en attente
              </span>
            )}
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {visibleSuggestions.map((s) => (
              <div
                key={s.id}
                className={`rounded-xl border p-4 transition ${
                  s.applied
                    ? 'border-success/40 bg-success/5'
                    : 'border-border bg-surface2/60 hover:border-border/80'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                        s.type === 'cut'
                          ? 'bg-accent/15 text-accent'
                          : s.type === 'music'
                          ? 'bg-accent2/15 text-accent2'
                          : s.type === 'subtitle'
                          ? 'bg-pink-500/15 text-pink-400'
                          : s.type === 'transition'
                          ? 'bg-cyan-500/15 text-cyan-400'
                          : 'bg-orange-500/15 text-orange-400'
                      }`}
                    >
                      {s.type}
                    </span>
                    <span className="text-[10px] font-mono text-muted">{fmtTime(s.timestamp)}</span>
                  </div>
                  {s.applied ? (
                    <Check className="w-4 h-4 text-success" />
                  ) : (
                    <div className="flex gap-1">
                      <button
                        onClick={() => applySuggestion(s.id)}
                        className="w-7 h-7 rounded-md bg-success/15 text-success hover:bg-success/25 transition flex items-center justify-center"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => dismissSuggestion(s.id)}
                        className="w-7 h-7 rounded-md bg-surface text-muted hover:text-error hover:bg-error/15 transition flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
                <div className="font-semibold text-sm mb-1">{s.title}</div>
                <div className="text-xs text-muted leading-snug mb-3">{s.description}</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1 rounded-full bg-surface overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-accent2"
                      style={{ width: `${s.confidence}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-muted">{s.confidence}%</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
