import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white py-20 px-4 md:px-20 border-t border-primary/5">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-12">
        <div className="text-center flex flex-col gap-6">
          <p className="serif-heading text-2xl md:text-3xl text-primary italic font-light">
            Reinventing Africa&apos;s Future, Brick by Brick
          </p>
          <div className="flex items-center justify-center gap-4 text-primary/40">
            <div className="h-px w-12 bg-current" />
            <span className="text-[10px] uppercase tracking-[0.5em]">
              Brownstone Construction
            </span>
            <div className="h-px w-12 bg-current" />
          </div>
        </div>
        <div className="w-full flex flex-col md:flex-row justify-between items-center text-taupe text-[12px] uppercase tracking-widest gap-8">
          <div className="flex gap-8">
            <Link
              href="https://brownstoneltd.com/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Portfolio
            </Link>
            <Link
              href="https://brownstoneltd.com/about"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Philosophy
            </Link>
            <Link
              href="https://brownstoneltd.com/services"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Sustainability
            </Link>
          </div>
          <p>© 2026 Brownstone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
