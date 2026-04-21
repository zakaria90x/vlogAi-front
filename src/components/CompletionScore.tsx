import { useProjectStore } from '../store/useProjectStore';

export function CompletionScore() {
  const score = useProjectStore((s) => s.completionScore());
  const color = score > 80 ? '#10b981' : score > 50 ? '#f59e0b' : '#ef4444';
  const r = 20;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  return (
    <div className="glass rounded-full pl-2 pr-3 py-1.5 flex items-center gap-2 border border-border">
      <div className="relative w-11 h-11">
        <svg className="w-11 h-11 -rotate-90" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r={r} stroke="#252538" strokeWidth="4" fill="none" />
          <circle
            cx="24"
            cy="24"
            r={r}
            stroke={color}
            strokeWidth="4"
            fill="none"
            strokeDasharray={c}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease' }}
          />
        </svg>
        <div
          className="absolute inset-0 flex items-center justify-center text-[11px] font-bold"
          style={{ color }}
        >
          {score}%
        </div>
      </div>
      <div className="hidden sm:block">
        <div className="text-[10px] uppercase tracking-wider text-muted font-semibold">Projet</div>
        <div className="text-xs font-semibold text-text leading-tight">Progression</div>
      </div>
    </div>
  );
}
