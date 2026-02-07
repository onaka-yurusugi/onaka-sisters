export function HeroSection() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-4 py-20 text-center">
      {/* Background glow effects - each sister's theme color */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-rose-500/20 blur-[120px] animate-glow-pulse" />
        <div className="absolute right-1/3 top-1/3 h-56 w-56 rounded-full bg-cyan-500/15 blur-[100px] animate-glow-pulse [animation-delay:0.6s]" />
        <div className="absolute bottom-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-500/15 blur-[150px] animate-glow-pulse [animation-delay:1.2s]" />
        <div className="absolute bottom-1/4 left-1/3 h-48 w-48 rounded-full bg-emerald-500/10 blur-[100px] animate-glow-pulse [animation-delay:1.8s]" />
        <div className="absolute right-1/4 top-1/2 h-60 w-60 rounded-full bg-violet-500/20 blur-[130px] animate-glow-pulse [animation-delay:2.4s]" />
      </div>

      {/* Sparkle decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[15%] top-[20%] h-1 w-1 rounded-full bg-rose-300 animate-sparkle" />
        <div className="absolute left-[75%] top-[25%] h-1.5 w-1.5 rounded-full bg-amber-300 animate-sparkle [animation-delay:0.7s]" />
        <div className="absolute left-[25%] top-[65%] h-1 w-1 rounded-full bg-violet-300 animate-sparkle [animation-delay:1.4s]" />
        <div className="absolute left-[85%] top-[55%] h-0.5 w-0.5 rounded-full bg-cyan-300 animate-sparkle [animation-delay:2.1s]" />
        <div className="absolute left-[50%] top-[15%] h-1 w-1 rounded-full bg-emerald-300 animate-sparkle [animation-delay:0.3s]" />
        <div className="absolute left-[60%] top-[75%] h-1.5 w-1.5 rounded-full bg-rose-200 animate-sparkle [animation-delay:1.8s]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Subtitle */}
        <p className="mb-6 text-sm uppercase tracking-[0.3em] text-rose-400/80 animate-fade-in">
          Onaka Sisters Project
        </p>

        {/* Main title with gradient text and shimmer */}
        <h1 className="mb-6 animate-fade-in [animation-delay:0.2s]">
          <span className="relative inline-block">
            <span className="text-6xl font-extrabold sm:text-7xl md:text-8xl bg-linear-to-r from-rose-400 via-amber-300 to-violet-400 bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]">
              尾仲姉妹
            </span>
            {/* Title sparkle accents */}
            <span className="absolute -right-4 -top-4 h-2 w-2 rounded-full bg-amber-300/80 animate-sparkle [animation-delay:0.5s]" />
            <span className="absolute -left-3 top-1/2 h-1.5 w-1.5 rounded-full bg-rose-300/80 animate-sparkle [animation-delay:1.2s]" />
          </span>
        </h1>

        {/* Catchcopy with float animation */}
        <p className="mx-auto max-w-2xl text-lg text-gray-400 sm:text-xl animate-fade-in [animation-delay:0.4s]">
          5人の天才プログラマー姉妹が贈る、世界でたった一つのサプライズ
        </p>

        {/* Decorative line with expand animation */}
        <div className="mt-8 animate-fade-in [animation-delay:0.6s]">
          <div className="mx-auto h-0.5 w-24 animate-line-expand bg-linear-to-r from-transparent via-rose-500 to-transparent" />
        </div>

        {/* Scroll hint with float animation */}
        <div className="mt-12 animate-fade-in animate-float [animation-delay:0.8s]">
          <div className="mx-auto flex flex-col items-center gap-2 text-foreground/20">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom fade-out gradient */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-background to-transparent" />
    </section>
  );
}
