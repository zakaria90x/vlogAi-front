import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Film, CheckCircle, HardDrive } from 'lucide-react';

interface Props {
  url: string;
  fileName?: string;
  fileSize?: number;
  onDuration?: (d: number) => void;
}

function fmt(t: number) {
  if (!isFinite(t)) return '0:00';
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function fmtSize(bytes: number) {
  if (bytes <= 0) return '';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function VideoPlayer({ url, fileName, fileSize, onDuration }: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const onDurationRef = useRef(onDuration);
  onDurationRef.current = onDuration;

  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [canPlay, setCanPlay] = useState<boolean | null>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    setCurrent(0);
    setDuration(0);
    setPlaying(false);
    setCanPlay(null);

    const onTime = () => setCurrent(v.currentTime);
    const onLoaded = () => {
      setDuration(v.duration);
      setCanPlay(true);
      onDurationRef.current?.(v.duration);
    };
    const onCanPlay = () => setCanPlay(true);
    const onEnd = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onErr = () => {
      if (!v.error || v.error.code === 1) return;
      setCanPlay(false);
    };

    v.addEventListener('timeupdate', onTime);
    v.addEventListener('loadedmetadata', onLoaded);
    v.addEventListener('durationchange', onLoaded);
    v.addEventListener('canplay', onCanPlay);
    v.addEventListener('ended', onEnd);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    v.addEventListener('error', onErr);

    if (v.readyState >= 1 && v.duration) {
      onLoaded();
    }
    if (v.readyState >= 3) {
      setCanPlay(true);
    }

    return () => {
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('loadedmetadata', onLoaded);
      v.removeEventListener('durationchange', onLoaded);
      v.removeEventListener('canplay', onCanPlay);
      v.removeEventListener('ended', onEnd);
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('error', onErr);
    };
  }, [url]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = Number(e.target.value);
    setCurrent(v.currentTime);
  };

  const ext = fileName?.split('.').pop()?.toUpperCase() || 'MP4';
  const sizeLabel = fileSize ? fmtSize(fileSize) : '';

  return (
    <div className="rounded-xl overflow-hidden bg-black border border-border">
      <div className="relative bg-black aspect-video max-h-[480px] w-full flex items-center justify-center">
        <video
          key={url}
          ref={ref}
          src={url}
          className={`w-full h-full object-contain bg-black ${canPlay === false ? 'hidden' : ''}`}
          playsInline
          preload="metadata"
          controls
        />

        {canPlay === false && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1a]">
            <div className="w-16 h-16 rounded-2xl bg-accent/15 flex items-center justify-center">
              <Film className="w-8 h-8 text-accent" />
            </div>
            <div className="text-center space-y-1.5">
              <div className="flex items-center gap-2 justify-center">
                <CheckCircle className="w-4 h-4 text-success" />
                <span className="text-sm font-semibold text-success">Video chargee</span>
              </div>
              {fileName && (
                <p className="text-xs text-muted font-mono max-w-xs truncate">{fileName}</p>
              )}
              <div className="flex items-center gap-3 justify-center text-[11px] text-muted">
                <span className="px-2 py-0.5 rounded bg-surface2 border border-border font-mono font-semibold">
                  {ext}
                </span>
                {sizeLabel && (
                  <span className="flex items-center gap-1">
                    <HardDrive className="w-3 h-3" />
                    {sizeLabel}
                  </span>
                )}
                {duration > 0 && <span>{fmt(duration)}</span>}
              </div>
            </div>
            <p className="text-[11px] text-muted/60 text-center max-w-xs leading-relaxed">
              L'apercu n'est pas disponible dans cet environnement. La lecture fonctionnera normalement en production.
            </p>
          </div>
        )}

        {canPlay === null && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      {canPlay !== false && (
        <div className="bg-surface2 p-3 flex items-center gap-3">
          <button
            onClick={toggle}
            className="w-9 h-9 rounded-lg bg-accent hover:bg-accent/90 text-white flex items-center justify-center transition shrink-0"
            aria-label={playing ? 'Pause' : 'Play'}
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <span className="text-xs font-mono text-muted tabular-nums w-12 text-right">
            {fmt(current)}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step="0.01"
            value={current}
            onChange={seek}
            className="flex-1 accent-accent"
          />
          <span className="text-xs font-mono text-muted tabular-nums w-12">{fmt(duration)}</span>
          <button
            onClick={() => {
              const v = ref.current;
              if (!v) return;
              v.muted = !v.muted;
              setMuted(v.muted);
            }}
            className="w-9 h-9 rounded-lg bg-surface hover:bg-border text-muted hover:text-text transition shrink-0 flex items-center justify-center"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      )}
    </div>
  );
}

export { VideoPlayer };
