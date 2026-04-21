import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useSmoothScroll = ({ enabled, routeKey }) => {
  const locomotiveRef = useRef(null);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      return undefined;
    }

    let isMounted = true;
    let resizeHandler;

    const initSmoothScroll = async () => {
      try {
        const LocomotiveModule = await import("locomotive-scroll");
        const LocomotiveScroll = LocomotiveModule.default;

        if (!isMounted || typeof LocomotiveScroll !== "function") {
          return;
        }

        const locomotive = new LocomotiveScroll({
          scrollCallback: () => ScrollTrigger.update(),
          lenisOptions: {
            lerp: 0.08,
            smoothWheel: true,
            syncTouch: false,
          },
        });

        locomotiveRef.current = locomotive;

        resizeHandler = () => {
          locomotiveRef.current?.resize?.();
          ScrollTrigger.refresh();
        };

        window.addEventListener("resize", resizeHandler);

        requestAnimationFrame(() => {
          locomotiveRef.current?.resize?.();
          ScrollTrigger.refresh();
        });
      } catch (error) {
        console.error("Failed to initialize locomotive-scroll", error);
      }
    };

    initSmoothScroll();

    return () => {
      isMounted = false;

      if (resizeHandler) {
        window.removeEventListener("resize", resizeHandler);
      }

      if (locomotiveRef.current?.destroy) {
        locomotiveRef.current.destroy();
      }

      locomotiveRef.current = null;
      ScrollTrigger.refresh();
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    window.scrollTo({ top: 0, behavior: "auto" });

    requestAnimationFrame(() => {
      locomotiveRef.current?.resize?.();
      ScrollTrigger.refresh();
    });
  }, [enabled, routeKey]);

  return locomotiveRef;
};
