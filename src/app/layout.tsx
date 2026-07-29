import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Ardi Salim — Automation Engineer",
  description:
    "Portofolio Ardi Salim, mahasiswa Teknologi Rekayasa Otomasi UNDIP dengan fokus pada embedded systems, IoT, robotika, dan hardware.",
  keywords: [
    "Ardi Salim",
    "Automation Engineering",
    "Embedded Systems",
    "IoT",
    "Robotika",
    "ESP32",
    "PCB Design",
    "UNDIP",
    "Portfolio",
  ],
  authors: [{ name: "Ardi Salim" }],
  openGraph: {
    title: "Ardi Salim — Automation Engineer",
    description:
      "Embedded systems, IoT, robotika, dan hardware untuk sistem otomasi yang terhubung.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
