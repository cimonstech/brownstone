export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-20 py-6 bg-background-light/80 backdrop-blur-md border-b border-primary/5">
      <div className="flex items-center gap-3 text-primary">
        <div className="size-6">
          <svg
            fill="currentColor"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              clipRule="evenodd"
              d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z"
              fillRule="evenodd"
            />
          </svg>
        </div>
        <h2 className="text-base font-bold tracking-[0.2em] uppercase">
          Brownstone
        </h2>
      </div>
      <a
        href="#contact"
        className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-6 bg-primary text-ivory text-sm font-medium tracking-wide transition-all hover:bg-primary/90"
      >
        Contact
      </a>
    </header>
  );
}
