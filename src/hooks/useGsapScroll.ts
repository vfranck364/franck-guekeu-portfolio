import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Setup<T extends HTMLElement> = (root: T) => void | (() => void);

/**
 * Runs scroll animation setup only on large screens and only when the user
 * has not requested reduced motion. GSAP's matchMedia handles live changes
 * to viewport size and motion preference, and reverts all styles/triggers.
 */
export function useGsapScroll<T extends HTMLElement>(
  ref: RefObject<T | null>,
  setup: Setup<T>,
  dependencies: unknown[] = [],
) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      let customCleanup: void | (() => void);
      let disposed = false;
      let refreshFrame = 0;
      const context = gsap.context(() => {
        customCleanup = setup(root);
      }, root);

      const refresh = () => {
        if (!disposed) {
          cancelAnimationFrame(refreshFrame);
          refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
        }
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

    return () => media.revert();
    // The caller controls the lifecycle through the supplied dependencies.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
