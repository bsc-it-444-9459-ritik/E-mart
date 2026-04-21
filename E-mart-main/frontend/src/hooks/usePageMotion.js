import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const usePageMotion = (scopeRef, deps = []) => {
  useLayoutEffect(() => {
    if (!scopeRef.current || typeof window === "undefined") {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const hero = scopeRef.current.querySelector('[data-reveal="hero"]');

      if (hero) {
        gsap.fromTo(
          hero,
          { autoAlpha: 0, y: 42 },
          { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" }
        );
      }

      gsap.utils.toArray('[data-reveal="fade"]').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
            },
          }
        );
      });

      gsap.utils.toArray("[data-stagger]").forEach((container) => {
        const items = Array.from(container.children);

        if (!items.length) {
          return;
        }

        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: container,
              start: "top 84%",
            },
          }
        );
      });

      gsap.utils.toArray("[data-parallax]").forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, scopeRef);

    return () => ctx.revert();
  }, [scopeRef, ...deps]);
};
