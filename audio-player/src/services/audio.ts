import type { RepeatMode, Track } from "../types/index.ts";
import { getTrackAudioUrl } from "../utils/media.ts";

export interface AudioCallbacks {
  onTimeUpdate: (currentTime: number, duration: number) => void;
  onEnded: () => void;
  onPlayStateChange: (isPlaying: boolean) => void;
}

export class AudioService {
  private audio: HTMLAudioElement;
  private callbacks: AudioCallbacks;
  private volume = 0.7;

  constructor(callbacks: AudioCallbacks) {
    this.callbacks = callbacks;
    this.audio = new Audio();
    this.audio.volume = this.volume;
    this.bindEvents();
  }

  private bindEvents(): void {
    this.audio.addEventListener("timeupdate", () => {
      this.callbacks.onTimeUpdate(this.audio.currentTime, this.getDuration());
    });

    this.audio.addEventListener("loadedmetadata", () => {
      this.callbacks.onTimeUpdate(this.audio.currentTime, this.getDuration());
    });

    this.audio.addEventListener("ended", () => {
      this.callbacks.onPlayStateChange(false);
      this.callbacks.onEnded();
    });

    this.audio.addEventListener("play", () => {
      this.callbacks.onPlayStateChange(true);
    });

    this.audio.addEventListener("pause", () => {
      this.callbacks.onPlayStateChange(false);
    });
  }

  loadTrack(track: Track): void {
    this.audio.src = getTrackAudioUrl(track.id);
    this.audio.load();
  }

  async play(): Promise<void> {
    await this.audio.play();
  }

  pause(): void {
    this.audio.pause();
  }

  togglePlay(): void {
    if (this.audio.paused) {
      void this.play();
    } else {
      this.pause();
    }
  }

  seekTo(seconds: number): void {
    const duration = this.getDuration();
    const clamped = Math.max(0, Math.min(seconds, duration || seconds));
    this.audio.currentTime = clamped;
    this.callbacks.onTimeUpdate(clamped, duration);
  }

  seekBy(delta: number): void {
    this.seekTo(this.audio.currentTime + delta);
  }

  seekByPercent(percent: number): void {
    const duration = this.getDuration();
    if (duration > 0) {
      this.seekTo(duration * percent);
    }
  }

  setVolume(value: number): void {
    this.volume = Math.max(0, Math.min(1, value));
    this.audio.volume = this.volume;
  }

  getVolume(): number {
    return this.volume;
  }

  getCurrentTime(): number {
    return this.audio.currentTime;
  }

  getDuration(): number {
    return Number.isFinite(this.audio.duration) ? this.audio.duration : 0;
  }

  isPaused(): boolean {
    return this.audio.paused;
  }

  getNextTrack(
    tracks: Track[],
    current: Track,
    shuffle: boolean
  ): Track | null {
    if (tracks.length === 0) {
      return null;
    }

    if (shuffle) {
      const others = tracks.filter((track) => track.id !== current.id);
      if (others.length === 0) {
        return current;
      }
      const index = Math.floor(Math.random() * others.length);
      return others[index] ?? null;
    }

    const index = tracks.findIndex((track) => track.id === current.id);
    if (index === -1) {
      return tracks[0] ?? null;
    }
    return tracks[(index + 1) % tracks.length] ?? null;
  }

  getPreviousTrack(tracks: Track[], current: Track): Track | null {
    if (tracks.length === 0) {
      return null;
    }

    const index = tracks.findIndex((track) => track.id === current.id);
    if (index === -1) {
      return tracks[0] ?? null;
    }
    return tracks[(index - 1 + tracks.length) % tracks.length] ?? null;
  }

  resolveEndedTrack(
    tracks: Track[],
    current: Track,
    shuffle: boolean,
    repeat: RepeatMode
  ): Track | null {
    if (repeat === "one") {
      return current;
    }

    const next = this.getNextTrack(tracks, current, shuffle);
    if (next) {
      return next;
    }

    if (repeat === "all") {
      return tracks[0] ?? null;
    }

    return null;
  }
}
