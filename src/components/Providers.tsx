"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import SketchMotionProvider from "@/components/SketchMotionProvider";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SmoothScrollProvider>
        <SketchMotionProvider>{children}</SketchMotionProvider>
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
