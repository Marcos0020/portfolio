import { useEffect } from 'react';
import type { PointerEvent } from 'react';

// Measure the stationary parent, never the moving surface. One write per frame.
const pending = new WeakMap<HTMLElement, number>();
function clear({ currentTarget: target }: PointerEvent<HTMLElement>) {
  const frame = pending.get(target);
  if (frame !== undefined) cancelAnimationFrame(frame);
  pending.delete(target);
  target.style.removeProperty('--px');
  target.style.removeProperty('--py');
}
function move({ currentTarget: target, clientX, clientY, pointerType }: PointerEvent<HTMLElement>) {
  if (target.tagName === 'SUMMARY' && !target.closest('#ia-tools')) return;
  if (
    pointerType !== 'mouse' ||
    !matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
      .matches
  )
    return;
  const frame = pending.get(target);
  if (frame !== undefined) cancelAnimationFrame(frame);
  pending.set(
    target,
    requestAnimationFrame(() => {
      pending.delete(target);
      if (!target.isConnected) return;
      const rect = target.getBoundingClientRect();
      const fraction = (offset: number, size: number) =>
        Math.max(-1, Math.min(1, (2 * offset) / size - 1)).toFixed(3);
      target.style.setProperty('--px', fraction(clientX - rect.left, rect.width));
      target.style.setProperty('--py', fraction(clientY - rect.top, rect.height));
    }),
  );
}
export const tilt = { onPointerMove: move, onPointerLeave: clear, onPointerCancel: clear };

export function useReveal() {
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (motion.matches && entry.boundingClientRect.top > 60)
            entry.target.classList.add('arrive');
        }
      },
      { rootMargin: '0px 0px -4% 0px' },
    );
    const elements = document.querySelectorAll(
      '.section-head,.job,.project,.skillset,.education,.contact,.stats',
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// Resolve estimated heights before native fragment navigation calculates its endpoint.
export function useAnchorLayout() {
  useEffect(() => {
    const main = document.querySelector('main')!;
    const activate = () => main.classList.add('anchor-ready');
    const click = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href^="#"]')) activate();
    };
    const initial = document.getElementById(location.hash.slice(1));
    if (initial) {
      activate();
      if (!window.scrollY) initial.scrollIntoView({ behavior: 'instant' });
    }
    document.addEventListener('click', click, true);
    window.addEventListener('hashchange', activate);
    return () => {
      document.removeEventListener('click', click, true);
      window.removeEventListener('hashchange', activate);
    };
  }, []);
}
