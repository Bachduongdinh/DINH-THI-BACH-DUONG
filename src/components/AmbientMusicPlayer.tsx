import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { mediaConfig } from '../data/mediaConfig';
import { Language } from '../data/portfolioData';

interface AmbientMusicPlayerProps {
  lang: Language;
  isPlaying: boolean;
  onSetPlaying: (playing: boolean) => void;
  pausedByVideo: boolean;
  onAudioEnergy?: (energy: number) => void;
}

const VOLUME_KEY = 'bd_portfolio_music_vol_v2';

/**
 * Playful, groovy 105 BPM neo-soul / nu-disco instrumental synthesized cleanly
 * via Web Audio API:
 * - Warm electric piano 7th/9th chords
 * - Bouncy syncopated bassline
 * - Funky muted off-beat chops
 * - Crisp kick, handclap snare, swung hi-hats
 * - Playful horn-like lead motif on alternate bars
 * Exposes live AnalyserNode energy so the dancer & equalizer groove in sync!
 */
class GroovyVinylEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private running = false;
  private dataArray: Uint8Array<ArrayBuffer> | null = null;

  // Fmaj9 -> Dm9 -> Gm9 -> C13 (warm, sunny, confident neo-soul turnaround)
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [146.83, 174.61, 220.0, 261.63, 329.63], // Dm9
    [196.0, 233.08, 293.66, 349.23, 440.0], // Gm9
    [130.81, 233.08, 293.66, 329.63, 440.0], // C13
  ];

  private readonly bassRoots: number[] = [87.31, 73.42, 98.0, 65.41];
  private readonly melodyNotes: (number | null)[] = [
    523.25, null, 659.25, 587.33,
    null, 523.25, 440.0, null,
    587.33, null, 523.25, 440.0,
    392.0, null, 440.0, 523.25,
  ];

  start(volume: number) {
    if (this.running) {
      this.setVolume(volume);
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 3;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.dataArray = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

      this.masterGain.connect(comp);
      comp.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    this.running = true;
    const now = this.ctx.currentTime;
    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setValueAtTime(0.0001, now);
    this.masterGain?.gain.linearRampToValueAtTime(
      Math.max(0.0001, volume * 0.72),
      now + 0.55
    );

    // 105 BPM eighth-note step = ~285.7ms
    const stepMs = (60 / 105 / 2) * 1000;
    this.tick();
    this.timer = window.setInterval(() => this.tick(), stepMs);
  }

  getEnergy(): number {
    if (!this.analyser || !this.dataArray || !this.running) return 0;
    this.analyser.getByteFrequencyData(this.dataArray);
    let sum = 0;
    for (let i = 0; i < 12; i++) sum += this.dataArray[i];
    return Math.min(1, sum / (12 * 180));
  }

  private tick() {
    if (!this.ctx || !this.masterGain || !this.running) return;
    const now = this.ctx.currentTime;
    const beatInBar = this.step % 8; // 8 eighth-notes per bar
    const barIdx = Math.floor(this.step / 8) % this.chords.length;
    const chord = this.chords[barIdx];

    // Kick drum on 1, 3, and bouncy syncopated pickup
    if (beatInBar === 0 || beatInBar === 4 || beatInBar === 6) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(142, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.13);
      g.gain.setValueAtTime(beatInBar === 6 ? 0.22 : 0.34, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    // Crisp handclap / snare on beats 2 & 4
    if (beatInBar === 2 || beatInBar === 6) {
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.08);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const ch = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) ch[i] = Math.random() * 2 - 1;
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.value = 1750;
      hp.Q.value = 1.4;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
      noise.connect(hp);
      hp.connect(g);
      g.connect(this.masterGain);
      noise.start(now);
      noise.stop(now + 0.09);
    }

    // Swung hi-hat tick every eighth note
    {
      const swingOffset = beatInBar % 2 === 1 ? 0.022 : 0;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.032);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const ch = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) ch[i] = Math.random() * 2 - 1;
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 7200;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(beatInBar % 2 === 0 ? 0.05 : 0.032, now + swingOffset);
      g.gain.exponentialRampToValueAtTime(0.0001, now + swingOffset + 0.035);
      noise.connect(hp);
      hp.connect(g);
      g.connect(this.masterGain);
      noise.start(now + swingOffset);
      noise.stop(now + swingOffset + 0.04);
    }

    // Bouncy bass guitar line
    const root = this.bassRoots[barIdx];
    if (beatInBar === 0 || beatInBar === 3 || beatInBar === 5) {
      const bass = this.ctx.createOscillator();
      const bg = this.ctx.createGain();
      const lp = this.ctx.createBiquadFilter();
      bass.type = 'triangle';
      const noteFreq =
        beatInBar === 0 ? root : beatInBar === 3 ? root * 1.5 : root * 1.19;
      bass.frequency.setValueAtTime(noteFreq, now);
      lp.type = 'lowpass';
      lp.frequency.value = 520;
      bg.gain.setValueAtTime(0.0001, now);
      bg.gain.linearRampToValueAtTime(0.28, now + 0.015);
      bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      bass.connect(lp);
      lp.connect(bg);
      bg.connect(this.masterGain);
      bass.start(now);
      bass.stop(now + 0.3);
    }

    // Warm electric piano comping chords (beats 1 & offbeat 4.5)
    if (beatInBar === 0 || beatInBar === 3) {
      chord.forEach((freq, i) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(beatInBar === 0 ? 0.065 : 0.042, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + (beatInBar === 0 ? 0.9 : 0.42));
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 1.0);
      });
    }

    // Funky muted guitar skank chop on offbeats 1.5, 3.5, 5.5
    if (beatInBar === 1 || beatInBar === 5) {
      const f = chord[2] * 2;
      const gtr = this.ctx.createOscillator();
      const bp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      gtr.type = 'sawtooth';
      gtr.frequency.setValueAtTime(f, now);
      bp.type = 'bandpass';
      bp.frequency.value = 1400;
      bp.Q.value = 3.2;
      g.gain.setValueAtTime(0.032, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      gtr.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      gtr.start(now);
      gtr.stop(now + 0.09);
    }

    // Playful saxophone-tinted melody on alternate bars
    const mel = this.melodyNotes[this.step % this.melodyNotes.length];
    if (mel && Math.floor(this.step / 16) % 2 === 0) {
      const lead = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      lead.type = 'triangle';
      lead.frequency.setValueAtTime(mel, now);
      lp.type = 'lowpass';
      lp.frequency.value = 1600;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.055, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      lead.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      lead.start(now);
      lead.stop(now + 0.36);
    }

    this.step += 1;
  }

  setVolume(volume: number) {
    if (!this.ctx || !this.masterGain || !this.running) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.linearRampToValueAtTime(
      Math.max(0.0001, volume * 0.72),
      now + 0.2
    );
  }

  stop() {
    this.running = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }
}

export function AmbientMusicPlayer({
  lang,
  isPlaying,
  onSetPlaying,
  pausedByVideo,
  onAudioEnergy,
}: AmbientMusicPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [eqLevels, setEqLevels] = useState([0.2, 0.35, 0.25]);
  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(VOLUME_KEY);
      if (saved !== null) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return 0.18;
  });

  const synthRef = useRef<GroovyVinylEngine | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasCustomFile = Boolean(mediaConfig.audioTrack.src);
  const activelySpinning = isPlaying && !pausedByVideo;

  useEffect(() => {
    try {
      localStorage.setItem(VOLUME_KEY, String(volume));
    } catch {
      // Ignore storage errors
    }
    const effective = muted ? 0 : volume;
    if (hasCustomFile && audioRef.current) {
      audioRef.current.volume = effective;
    } else if (synthRef.current) {
      synthRef.current.setVolume(effective);
    }
  }, [volume, muted, hasCustomFile]);

  useEffect(() => {
    if (activelySpinning) {
      const effective = muted ? 0 : volume;
      if (hasCustomFile && audioRef.current) {
        audioRef.current.volume = effective;
        audioRef.current.play().catch(() => onSetPlaying(false));
      } else {
        if (!synthRef.current) synthRef.current = new GroovyVinylEngine();
        synthRef.current.start(effective);
      }
    } else {
      if (hasCustomFile && audioRef.current) {
        audioRef.current.pause();
      } else {
        synthRef.current?.stop();
      }
    }
  }, [activelySpinning, hasCustomFile, muted, volume, onSetPlaying]);

  // Sample live audio energy for dancer groove & equalizer bars
  useEffect(() => {
    if (!activelySpinning) {
      onAudioEnergy?.(0);
      setEqLevels([0.15, 0.15, 0.15]);
      return;
    }
    let raf = 0;
    const poll = (now: number) => {
      const live = synthRef.current?.getEnergy() ?? 0;
      const fallback = 0.25 + Math.abs(Math.sin((now / 1000) * 5.5)) * 0.45;
      const energy = live > 0.01 ? live : fallback;
      onAudioEnergy?.(energy);
      setEqLevels([
        Math.min(1, 0.2 + energy * 0.85),
        Math.min(1, 0.3 + Math.abs(Math.sin(now * 0.008)) * energy * 0.8),
        Math.min(1, 0.18 + energy * 0.72),
      ]);
      raf = requestAnimationFrame(poll);
    };
    raf = requestAnimationFrame(poll);
    return () => cancelAnimationFrame(raf);
  }, [activelySpinning, onAudioEnergy]);

  useEffect(() => {
    return () => {
      synthRef.current?.stop();
      audioRef.current?.pause();
    };
  }, []);

  return (
    <div className="no-print fixed bottom-5 left-5 z-40 flex items-center gap-3">
      {hasCustomFile && (
        <audio ref={audioRef} src={mediaConfig.audioTrack.src} loop preload="none" />
      )}

      {/* Vintage Vinyl Disc with animated tonearm */}
      <button
        type="button"
        onClick={() => onSetPlaying(!isPlaying)}
        data-cursor="Play"
        aria-label={activelySpinning ? 'Pause music' : 'Play groovy soundtrack'}
        className="relative flex h-14 w-14 items-center justify-center rounded-full shadow-lg cursor-pointer shrink-0 border border-[#F5EBDD]/45"
        style={{
          background:
            'repeating-radial-gradient(circle at center, #121010 0px, #121010 2px, #211919 2.5px, #4D0808 4px)',
        }}
      >
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full bg-[#800000] border border-[#F5EBDD]/80 ${
            activelySpinning ? 'animate-vinyl-spin' : ''
          }`}
        >
          <span className="font-serif italic text-[9px] font-semibold text-[#F5EBDD] leading-none">
            BD
          </span>
        </span>

        {/* Animated vinyl tonearm */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 right-1 h-7 w-1 origin-top rounded-full bg-[#D9AAA5] transition-transform duration-500 shadow"
          style={{
            transform: activelySpinning ? 'rotate(24deg)' : 'rotate(-16deg)',
          }}
        >
          <span className="absolute -bottom-0.5 -left-0.5 h-2 w-2 rounded-full bg-[#FFF5E8]" />
        </span>

        <span className="absolute -bottom-0.5 -left-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF5E8] text-[#800000] shadow-sm">
          {activelySpinning ? (
            <Pause className="h-2.5 w-2.5" />
          ) : (
            <Play className="h-2.5 w-2.5 ml-0.5" />
          )}
        </span>
      </button>

      {/* Equalizer & Volume capsule */}
      <div className="flex items-center gap-2 rounded-full bg-[#FFF5E8] text-[#800000] px-3.5 py-2 shadow-md border border-[#800000]/20 text-xs font-medium">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex items-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
            {eqLevels.map((lvl, idx) => (
              <span
                key={idx}
                className="w-[2.5px] rounded-full bg-[#800000] transition-[height] duration-75"
                style={{ height: `${Math.max(20, Math.round(lvl * 100))}%` }}
              />
            ))}
          </span>
          <span>
            {pausedByVideo
              ? lang === 'en'
                ? 'Paused'
                : 'Tạm dừng'
              : activelySpinning
              ? '105 BPM'
              : lang === 'en'
              ? 'Sound off'
              : 'Đang tắt'}
          </span>
        </button>

        {expanded && (
          <div className="flex items-center gap-2 pl-2 border-l border-[#800000]/20">
            <button
              type="button"
              onClick={() => setMuted((prev) => !prev)}
              aria-label={muted ? 'Unmute' : 'Mute'}
              className="text-[#800000] cursor-pointer"
            >
              {muted || volume === 0 ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={muted ? 0 : volume}
              onChange={(e) => {
                const next = Number(e.target.value);
                setMuted(next === 0);
                setVolume(next);
              }}
              aria-label="Volume"
              className="w-16 accent-[#800000] cursor-pointer"
            />
          </div>
        )}
      </div>
    </div>
  );
}
