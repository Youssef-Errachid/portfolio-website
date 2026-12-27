import { useState, useEffect } from 'react';

export const PHRASES = [
  'Building Digital Solutions.',
  'Crafting Robust Applications.',
  'Evolving Full-Stack Dev.',
  'Passionate Problem Solver.',
];

/**
 * Typewriter effect that cycles through the provided phrases (or default PHRASES).
 * Returns the current displayed text string.
 * Mirrors the original typewriter loop from script.js.
 */
export function useTypewriter(phrases = PHRASES) {
  const [displayText, setDisplayText] = useState('');
  const phraseKey = (Array.isArray(phrases) && phrases.length > 0 ? phrases : PHRASES)
    .join('\u0001');

  useEffect(() => {
    const list = phraseKey.split('\u0001').filter(Boolean);
    const activeList = list.length > 0 ? list : PHRASES;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayText(activeList[0]);
      return undefined;
    }

    const state = {
      i: 0,
      j: 0,
      currentPhrase: [],
      isDeleting: false,
      isEnd: false,
    };
    let timeoutId;

    setDisplayText('');

    function loop() {
      const s = state;
      s.isEnd = false;

      setDisplayText(s.currentPhrase.join(''));
      const current = activeList[s.i];

      if (s.i < activeList.length) {
        if (!s.isDeleting && s.j <= current.length) {
          s.currentPhrase.push(current[s.j]);
          s.j++;
        }
        if (s.isDeleting && s.j <= current.length) {
          s.currentPhrase.pop();
          s.j--;
        }
        if (s.j === current.length) {
          s.isEnd = true;
          s.isDeleting = true;
        }
        if (s.isDeleting && s.j === 0) {
          s.currentPhrase = [];
          s.isDeleting = false;
          s.i++;
          if (s.i === activeList.length) s.i = 0;
        }
      }

      const spedUp = Math.random() * (80 - 50) + 50;
      const normalSpeed = Math.random() * (200 - 100) + 100;
      const time = s.isEnd ? 2000 : s.isDeleting ? spedUp : normalSpeed;
      timeoutId = setTimeout(loop, time);
    }

    loop();
    return () => clearTimeout(timeoutId);
  }, [phraseKey]);

  return displayText;
}
