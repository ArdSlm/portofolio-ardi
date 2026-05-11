import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ardi Salim | Automation Engineering Portfolio",
  description:
    "Portfolio pribadi Ardi Salim — mahasiswa Teknologi Rekayasa Otomasi UNDIP yang gemar membangun sistem embedded, IoT, dan robotika.",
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
    title: "Ardi Salim | Automation Engineering Portfolio",
    description:
      "Mahasiswa Teknologi Rekayasa Otomasi yang gemar membangun sistem embedded, IoT, dan robotika.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-white`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
