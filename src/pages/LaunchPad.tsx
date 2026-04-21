import { useState } from 'react';
import { Sparkles, Copy, RefreshCw, Check, Loader2, Plus, X } from 'lucide-react';
import { useProjectStore } from '../store/useProjectStore';
import { apiService } from '../services/api';
import { toast } from '../store/useToastStore';
import { demoThumbnails } from '../services/demoData';
import type { SeoData } from '../types';

export function LaunchPad() {
  const {
    projectName,
    transcription,
    videoDuration,
    seoData,
    setSeoData,
    thumbnails,
    setThumbnails,
    selectThumbnail,
  } = useProjectStore();
  const [loading, setLoading] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [addingTag, setAddingTag] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await apiService.generateSEO(projectName, transcription || 'demo content', videoDuration);
      setSeoData(res);
      if (thumbnails.length === 0) setThumbnails(demoThumbnails());
      toast.success('SEO & miniatures générés');
    } finally {
      setLoading(false);
    }
  };

  const copy = async (t: string, label: string) => {
    try {
      await navigator.clipboard.writeText(t);
      toast.success(`${label} copié`);
    } catch {
      toast.error('Copie impossible');
    }
  };

  const updateSeo = (patch: Partial<SeoData>) => {
    if (!seoData) return;
    setSeoData({ ...seoData, ...patch });
  };

  const removeTag = (t: string) => {
    if (!seoData) return;
    setSeoData({ ...seoData, tags: seoData.tags.filter((x) => x !== t) });
  };

  const addTag = () => {
    if (!seoData || !newTag.trim()) {
      setAddingTag(false);
      setNewTag('');
      return;
    }
    setSeoData({ ...seoData, tags: [...seoData.tags, newTag.trim()] });
    setNewTag('');
    setAddingTag(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">LaunchPad</h1>
        <p className="text-muted mt-1">SEO • Miniatures • Score CTR</p>
      </div>

      <button
        onClick={generate}
        disabled={loading}
        className="rounded-2xl bg-gradient-to-r from-accent to-accent2 hover:opacity-95 disabled:opacity-50 text-white font-display font-bold py-4 px-6 flex items-center justify-center gap-2 transition shadow-xl shadow-accent/20"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Génération en cours...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Générer miniatures & SEO
          </>
        )}
      </button>

      {thumbnails.length > 0 && (
        <section className="rounded-2xl border border-border bg-surface/80 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold">
              {thumbnails.length} miniatures générées
            </h2>
            <span className="text-xs text-muted">Cliquer pour sélectionner</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {thumbnails.map((th) => (
              <button
                key={th.id}
                onClick={() => selectThumbnail(th.id)}
                className={`group relative aspect-video rounded-xl overflow-hidden border-2 transition text-left ${
                  th.selected ? 'border-accent shadow-xl shadow-accent/20' : 'border-border hover:border-border/80'
                }`}
                style={{ background: th.gradient }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
                <div className="absolute top-2 right-2 px-2 py-1 rounded-md bg-success/90 text-white text-[10px] font-bold">
                  ↑ {th.ctrScore.toFixed(1)}% CTR
                </div>
                {th.selected && (
                  <div className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-accent text-white text-[10px] font-bold">
                    <Check className="w-3 h-3" />
                    Sélectionnée
                  </div>
                )}
                <div className="absolute bottom-2 left-2 text-white text-xs font-semibold drop-shadow">
                  {th.style}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {seoData && (
        <section className="rounded-2xl border border-border bg-surface/80 p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">SEO YouTube Optimisé</h2>
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 rounded-full bg-surface2 overflow-hidden">
                <div
                  className="h-full"
                  style={{
                    width: `${seoData.seoScore}%`,
                    background:
                      seoData.seoScore > 75
                        ? 'linear-gradient(to right, #f59e0b, #10b981)'
                        : 'linear-gradient(to right, #ef4444, #f59e0b)',
                  }}
                />
              </div>
              <span className="text-xs font-mono text-muted">Score SEO: {seoData.seoScore}/100</span>
            </div>
          </div>

          <div>
            <label className="block text-xs text-muted mb-1.5">Titre</label>
            <div className="flex gap-2">
              <input
                value={seoData.title}
                onChange={(e) => updateSeo({ title: e.target.value })}
                className="flex-1 bg-surface2 border border-border rounded-lg px-3 py-2 text-sm focus:border-accent outline-none"
              />
              <button
                onClick={() => copy(seoData.title, 'Titre')}
                className="w-9 h-9 rounded-lg bg-surface2 border border-border hover:border-accent/60 text-muted hover:text-text transition flex items-center justify-center"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button
                onClick={generate}
                className="w-9 h-9 rounded-lg bg-surface2 border border-border hover:border-accent/60 text-muted hover:text-text transition flex items-center justify-center"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs text-muted mb-1.5">Description</label>
            <div className="flex gap-2 items-start">
              <textarea
                value={seoData.description}
                onChange={(e) => updateSeo({ description: e.target.value })}
                rows={6}
                className="flex-1 bg-surface2 border border-border rounded-lg px-3 py-2 text-sm focus:border-accent outline-none resize-y scrollbar-thin"
              />
              <button
                onClick={() => copy(seoData.description, 'Description')}
                className="w-9 h-9 rounded-lg bg-surface2 border border-border hover:border-accent/60 text-muted hover:text-text transition flex items-center justify-center shrink-0"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs text-muted mb-1.5">Tags ({seoData.tags.length})</label>
            <div className="flex flex-wrap gap-1.5">
              {seoData.tags.map((t) => (
                <button
                  key={t}
                  onClick={() => removeTag(t)}
                  className="group inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/15 text-accent text-xs font-medium hover:bg-error/15 hover:text-error transition"
                >
                  {t}
                  <X className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                </button>
              ))}
              {addingTag ? (
                <input
                  autoFocus
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onBlur={addTag}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') addTag();
                    if (e.key === 'Escape') {
                      setAddingTag(false);
                      setNewTag('');
                    }
                  }}
                  placeholder="nouveau tag"
                  className="bg-surface2 border border-accent/40 rounded-full px-2.5 py-1 text-xs outline-none w-32"
                />
              ) : (
                <button
                  onClick={() => setAddingTag(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface2 border border-border text-muted hover:text-text hover:border-accent/60 text-xs transition"
                >
                  <Plus className="w-3 h-3" />
                  Ajouter
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
