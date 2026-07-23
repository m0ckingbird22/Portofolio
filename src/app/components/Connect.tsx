"use client";

import Strands from "./Strands";

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/dhapihza/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/dhafi-ihza-b21b842b4/",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
  {
    name: "GitHub",
    href: "https://github.com/m0ckingbird22",
    path: "M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.46.11-3.05 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.83 0c2.2-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.75.81 1.2 1.84 1.2 3.1 0 4.43-2.69 5.41-5.25 5.69.42.36.79 1.08.79 2.18 0 1.58-.01 2.85-.01 3.24 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z",
  },
];

export default function Connect() {
  return (
    <section
      id="connect"
      className="relative min-h-screen flex flex-col items-center px-4 sm:px-6 py-16 sm:py-24 overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Strands
          colors={["#facc15", "#7C3AED", "#06B6D4"]}
          count={7}
          speed={0.2}
          amplitude={1}
          waviness={3}
          thickness={0.7}
          glow={3.6}
          taper={3}
          spread={4}
          intensity={0.5}
          saturation={1.3}
          opacity={0.85}
          scale={1.5}
        />
        <div className="absolute inset-0 bg-background/55" />
      </div>
      <div className="relative z-10 w-full max-w-7xl">
        <h2 className="text-foreground text-2xl sm:text-3xl md:text-4xl font-light">
          P5 - Connect
        </h2>
      </div>
      <div className="relative z-10 flex-1 w-full max-w-7xl flex flex-col items-center justify-center text-center gap-8">
        <div className="flex flex-col gap-3">
          <h3 className="text-foreground text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-none">
            Let&apos;s Connect
          </h3>
          <p className="text-foreground/60 text-base sm:text-lg">
            open for working, internship, &amp; freelance
          </p>
        </div>
        <div className="flex flex-wrap gap-4 justify-center">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-white/10 via-background/25 to-background/10 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.5)] ring-1 ring-white/5 flex items-center justify-center text-foreground/80 hover:text-foreground hover:bg-white/15 hover:scale-105 transition-all"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={s.path} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
