import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { HeroSlideProvider } from "@/contexts/HeroSlideContext";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brownstone Construction | Built for Long-Term Value",
  description:
    "A private real estate development firm focused on architectural authority and structural permanence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${sora.variable} font-display bg-background-light text-primary min-h-screen antialiased`}
        suppressHydrationWarning
      >
        <HeroSlideProvider>{children}</HeroSlideProvider>
      </body>
    </html>
  );
}
