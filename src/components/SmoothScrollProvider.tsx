"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, type ReactNode } from "react";

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let lenis: Lenis | undefined;
    let tickerCallback: ((time: number) => void) | undefined;

    const destroyLenis = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = undefined;
      }
      lenis?.destroy();
      lenis = undefined;
    };

    const syncPreference = () => {
      destroyLenis();
      if (reducedMotion.matches) return;

      lenis = new Lenis({
        autoRaf: false,
        anchors: {
          offset: -76,
          duration: 1,
        },
        duration: 1,
        easing: (time) => Math.min(1, 1.001 - 2 ** (-10 * time)),
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1,
        wheelMultiplier: 0.9,
        stopInertiaOnNavigate: true,
      });

      lenis.on("scroll", ScrollTrigger.update);
      tickerCallback = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    };

    const refresh = () => ScrollTrigger.refresh();
    syncPreference();
    reducedMotion.addEventListener("change", syncPreference);
    window.addEventListener("load", refresh, { once: true });

    return () => {
      window.removeEventListener("load", refresh);
      reducedMotion.removeEventListener("change", syncPreference);
      destroyLenis();
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);

  return children;
}
