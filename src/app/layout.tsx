import type { Metadata } from "next";
import { Fredoka, Sniglet, Audiowide, Cascadia_Mono, Noto_Emoji} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

const sniglet = Sniglet({
  variable: "--font-sniglet",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const audiowide = Audiowide({
  variable: "--font-audiowide",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const cascadia = Cascadia_Mono({
  variable: "--font-cascadia",
  subsets: ["latin"],
  display: "swap",
});

const notoEmoji = Noto_Emoji({
  variable: "--font-noto-emoji",
  subsets: ["emoji"],
  display: "swap",
});

const hackNerd = localFont({
    src: [
      {
        path: "./font/HackNerdFontMono-Bold.ttf",
        weight: "700",
        style: "normal",
      },
    ],
    variable: "--font-hack-nerd",
    display: "swap",
  });

export const metadata: Metadata = {
  title: "My Website",
  description: "Cute tech personal website",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body
        className={`
          ${fredoka.variable}
          ${sniglet.variable}
          ${audiowide.variable}
          ${cascadia.variable}
          ${notoEmoji.variable}
          ${hackNerd.variable}
          font-body
          bg-pink-mist
          text-main
          antialiased
        `}
      >
        {children}
      </body>
    </html>
  );
}
