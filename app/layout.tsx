import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Narendra Waghmare - VFX Artist | Video Editor | Filmmaker",
  description: "Portfolio of Narendra Waghmare: a VFX Artist, Video Editor, and Filmmaker with expertise in After Effects, Blender, and Nuke.",
  keywords: ["Narendra Waghmare", "VFX Artist", "Video Editor", "Filmmaker", "Portfolio", "After Effects", "Blender"],
  authors: [{ name: "Narendra Waghmare" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
