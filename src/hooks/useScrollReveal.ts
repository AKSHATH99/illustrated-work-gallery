import { useEffect } from "react";

/** Enables one-time viewport reveals only while the landing page is mounted. */
export function useScrollReveal() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof window.IntersectionObserver !== "function"
    ) {
      return;
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
    if (targets.length === 0) return;

    let observer: IntersectionObserver | undefined;
    const fallbackTimers = new Map<HTMLElement, number>();

    const reveal = (target: HTMLElement) => {
      if (target.hasAttribute("data-scroll-revealed")) return;
      target.setAttribute("data-scroll-revealed", "");
      const timer = fallbackTimers.get(target);
      if (timer !== undefined) {
        window.clearTimeout(timer);
        fallbackTimers.delete(target);
      }
    };

    try {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            reveal(entry.target as HTMLElement);
            observer?.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.04 },
      );
      targets.forEach((target) => observer?.observe(target));
      document.documentElement.classList.add("scroll-reveal-enabled");

      // Safety net: if the observer never delivers a callback for an element
      // (e.g. in an environment where IntersectionObserver is present but
      // never fires), reveal it anyway so content is never left hidden.
      targets.forEach((target) => {
        const timer = window.setTimeout(() => reveal(target), 2000);
        fallbackTimers.set(target, timer);
      });
    } catch {
      observer?.disconnect();
      fallbackTimers.forEach((timer) => window.clearTimeout(timer));
      fallbackTimers.clear();
      return;
    }

    return () => {
      observer?.disconnect();
      fallbackTimers.forEach((timer) => window.clearTimeout(timer));
      fallbackTimers.clear();
      document.documentElement.classList.remove("scroll-reveal-enabled");
      targets.forEach((target) => target.removeAttribute("data-scroll-revealed"));
    };
  }, []);
}
