import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "iFLYTEK AI Translator | Speak Every Language",
  description:
    "iFLYTEK smart AI translation and recording devices deliver real time two way voice translation, offline language packs, and automated speech to text for business, travel, study, and journalism.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
