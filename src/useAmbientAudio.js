import { useCallback, useEffect, useRef, useState } from 'react';
import { AMBIENT_AUDIO_SRC } from './data/exhibitionData.js';

const FADE_MS = 1000;

export function useAmbientAudio() {
  const audioRef = useRef(null);
  const frameRef = useRef(0);
  const enabledRef = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const audio = new Audio(AMBIENT_AUDIO_SRC);
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0;
    const markUnavailable = () => setAvailable(false);
    audio.addEventListener('error', markUnavailable);
    audioRef.current = audio;

    return () => {
      cancelAnimationFrame(frameRef.current);
      enabledRef.current = false;
      audio.removeEventListener('error', markUnavailable);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
  }, []);

  const fadeTo = useCallback((target, onDone) => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelAnimationFrame(frameRef.current);
    const from = audio.volume;
    const started = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - started) / FADE_MS);
      audio.volume = Math.min(1, Math.max(0, from + (target - from) * progress));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        onDone?.();
      }
    };

    frameRef.current = requestAnimationFrame(step);
  }, []);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (enabledRef.current) {
      enabledRef.current = false;
      fadeTo(0, () => audio.pause());
      setEnabled(false);
      return;
    }

    try {
      enabledRef.current = true;
      audio.volume = 0;
      await audio.play();
      fadeTo(1);
      setEnabled(true);
      setAvailable(true);
    } catch {
      enabledRef.current = false;
      setEnabled(false);
      setAvailable(false);
    }
  }, [fadeTo]);

  return { enabled, available, toggle };
}
