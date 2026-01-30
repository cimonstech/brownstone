"use client";

import Image from "next/image";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background-light/80 backdrop-blur-md border-b border-primary/5">
      <div className="max-w-[1200px] mx-auto px-4 md:px-20 flex items-center justify-between py-1">
        <div className="relative h-[52px] w-[132px] md:h-[58px] md:w-[158px] shrink-0">
          <Image
            src="/bs-logo-primary.png"
            alt="Brownstone"
            fill
            className="object-contain object-left"
            priority
          />
        </div>
        <a
          href="https://brownstoneltd.com/contact"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-[100px] shrink-0 cursor-pointer items-center justify-center h-8 px-5 bg-primary text-ivory text-sm font-medium tracking-wide transition-all hover:bg-primary/90"
          style={{ borderRadius: "60px" }}
        >
          Contact
        </a>
      </div>
    </header>
  );
}
