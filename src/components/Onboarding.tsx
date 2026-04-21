import { useState } from 'react';
import { useProjectStore } from '../store/useProjectStore';
import { Sparkles, Upload, Cpu, Send, Scissors, Files as Subtitles, Music, Eye, ArrowRight } from 'lucide-react';
import type { Modules } from '../types';

const MODULE_CARDS: Array<{ key: keyof Modules; icon: typeof Scissors; title: string; desc: string }> = [
  { key: 'smartCut', icon: Scissors, title: 'Smart Cut', desc: 'Coupe auto des silences & filler words' },
  { key: 'subtitles', icon: Subtitles, title: 'Sous-titres', desc: 'Transcription multilingue précise' },
  { key: 'moodSync', icon: Music, title: 'MoodSync', desc: 'Musique IA synchronisée aux émotions' },
  { key: 'eyeContact', icon: Eye, title: 'Eye Contact', desc: 'Correction regard caméra' },
];

export function Onboarding() {
  const seen = useProjectStore((s) => s.hasSeenOnboarding);
  const setSeen = useProjectStore((s) => s.setHasSeenOnboarding);
  const modules = useProjectStore((s) => s.modules);
  const toggleModule = useProjectStore((s) => s.toggleModule);
  const [step, setStep] = useState(0);

  if (seen) return null;

  const next = () => (step < 2 ? setStep(step + 1) : setSeen(true));

  return (
    <div className="fixed inset-0 z-[200] bg-bg/95 backdrop-blur-md flex items-center justify-center p-4 fade-in">
      <div className="glass rounded-2xl border border-border max-w-xl w-full p-8 sm:p-10 relative">
        <div className="min-h-[320px] slide-up" key={step}>
          {step === 0 && (
            <div className="text-center flex flex-col items-center gap-5">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-accent2 flex items-center justify-center shadow-2xl shadow-accent/30">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Bienvenue sur VlogAI
                </h1>
                <p className="text-muted mt-2 max-w-sm mx-auto">
                  Montez vos vlogs 10x plus vite avec l'IA.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 justify-center text-xs">
                {['Smart Cut', 'Sous-titres IA', 'Shorts viraux', 'SEO auto'].map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-surface2 border border-border text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
          {step === 1 && (
            <div className="flex flex-col gap-5">
              <div className="text-center">
                <h2 className="font-display text-2xl sm:text-3xl font-bold">Comment ça marche</h2>
                <p className="text-muted text-sm mt-1">Trois étapes pour un montage pro.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { i: Upload, t: 'Import', d: 'Déposez votre vidéo' },
                  { i: Cpu, t: 'Analyser', d: "L'IA fait le travail" },
                  { i: Send, t: 'Publier', d: 'Export multi-plateforme' },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border bg-surface2/60 p-4 flex flex-col items-center text-center gap-2"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/15 text-accent flex items-center justify-center">
                      <s.i className="w-5 h-5" />
                    </div>
                    <div className="font-semibold text-sm">{s.t}</div>
                    <div className="text-[11px] text-muted leading-snug">{s.d}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="flex flex-col gap-5">
              <div className="text-center">
                <h2 className="font-display text-2xl sm:text-3xl font-bold">Choisissez vos outils IA</h2>
                <p className="text-muted text-sm mt-1">Activables à tout moment depuis Modules.</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {MODULE_CARDS.map((m) => {
                  const on = modules[m.key];
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.key}
                      onClick={() => toggleModule(m.key)}
                      className={`text-left rounded-xl border p-3 transition ${
                        on
                          ? 'border-accent/60 bg-accent/10'
                          : 'border-border bg-surface2/60 hover:border-border/80'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            on ? 'bg-accent text-white' : 'bg-surface text-muted'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div
                          className={`w-8 h-[18px] rounded-full relative transition ${
                            on ? 'bg-accent' : 'bg-border'
                          }`}
                        >
                          <div
                            className={`absolute top-0.5 w-[14px] h-[14px] rounded-full bg-white transition ${
                              on ? 'left-[16px]' : 'left-0.5'
                            }`}
                          />
                        </div>
                      </div>
                      <div className="font-semibold text-sm">{m.title}</div>
                      <div className="text-[11px] text-muted leading-snug mt-0.5">{m.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-6">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === step ? 'w-8 bg-accent' : 'w-1.5 bg-border'
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 rounded-lg text-sm text-muted hover:text-text transition"
              >
                Retour
              </button>
            )}
            <button
              onClick={next}
              className="px-5 py-2 rounded-lg bg-accent hover:bg-accent/90 text-white text-sm font-semibold flex items-center gap-1.5 transition shadow-lg shadow-accent/20"
            >
              {step === 2 ? 'Commencer' : 'Suivant'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
