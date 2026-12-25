import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Setup<T extends HTMLElement> = (root: T) => void | (() => void);

/**
 * Motion stays enabled on every viewport. The page decides which choreography
 * is appropriate for desktop or touch screens; this hook only handles lifecycle,
 * reduced-motion preferences, GSAP cleanup and post-font scroll measurements.
 */
export function useGsapScroll<T extends HTMLElement>(
  ref: RefObject<T | null>,
  setup: Setup<T>,
  dependencies: unknown[] = [],
) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const preferences = gsap.matchMedia();
    preferences.add('(prefers-reduced-motion: no-preference)', () => {
      let customCleanup: void | (() => void);
      let refreshFrame = 0;
      let disposed = false;

      const context = gsap.context(() => {
        customCleanup = setup(root);
      }, root);

      const refresh = () => {
        if (disposed) return;
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          if (!disposed) ScrollTrigger.refresh();
        });
      };

      refresh();
      if (document.fonts?.ready) void document.fonts.ready.then(refresh);

      return () => {
        disposed = true;
        cancelAnimationFrame(refreshFrame);
        customCleanup?.();
        context.revert();
      };
    });

    return () => preferences.revert();
    // The caller controls the lifecycle through the supplied dependencies.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
