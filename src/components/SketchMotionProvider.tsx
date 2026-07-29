"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

export default function SketchMotionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const context = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(
        "[data-motion-section]",
        root,
      );

      sections.forEach((section) => {
        const revealItems = section.querySelectorAll<HTMLElement>(
          "[data-sketch-reveal]",
        );
        const drawItems =
          section.querySelectorAll<SVGGeometryElement>("[data-sketch-draw]");

        if (reducedMotion) {
          gsap.set(revealItems, { clearProps: "all" });
          gsap.set(drawItems, { strokeDashoffset: 0 });
          return;
        }

        if (revealItems.length) {
          gsap.fromTo(
            revealItems,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.09,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
                once: true,
              },
            },
          );
        }

        drawItems.forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
              once: true,
            },
          });
        });
      });
    }, root);

    return () => context.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
