"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useAppStore } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

interface LandingScrollShellProps {
  children: ReactNode;
}

/**
 * Coordinates Lenis smooth scrolling with GSAP ScrollTrigger across the landing page,
 * plus a GPU-composited scroll progress hairline and graceful reduced-motion fallback.
 */
export default function LandingScrollShell({ children }: LandingScrollShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const { settings } = useAppStore();

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const reduceMotion = prefersReduced || settings.reducedMotion;

    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Hero above-the-fold crisp entrance (never hidden if reduced motion).
      if (!reduceMotion) {
        gsap.from("[data-hero-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        // Scroll-triggered section reveals (GPU transform + opacity only).
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        // Staggered reveal cards inside [data-reveal-group].
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
          if (items.length === 0) return;
          gsap.from(items, {
            y: 20,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 84%",
              once: true,
            },
          });
        });

        // Curriculum distribution bar scaleX animation.
        gsap.utils.toArray<HTMLElement>("[data-bar-fill]").forEach((bar) => {
          gsap.from(bar, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 92%",
              once: true,
            },
          });
        });
      }

      // Top hairline scroll progress bar.
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      }
    }, root);

    let lenis: Lenis | null = null;
    let tickFn: ((time: number) => void) | null = null;

    if (!reduceMotion) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);
      tickFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickFn);
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      if (tickFn) gsap.ticker.remove(tickFn);
      lenis?.destroy();
      ctx.revert();
    };
  }, [settings.reducedMotion]);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-canvas text-ink">
      {/* Ultra-thin scroll progress hairline (compositor-only scaleX) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full bg-accent origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      {children}
    </div>
  );
}
