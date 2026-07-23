"use client";
import GridDistortion from "./GridDistortion";
import { useScrollBlur } from "./useScrollBlur";

export default function Hero() {
  const ref = useScrollBlur<HTMLElement>(6);
  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-24 overflow-hidden"
    >
      {/* Background — GridDistortion */}
      <div className="absolute inset-0">
        <GridDistortion
          imageSrc="https://images.pexels.com/photos/32271502/pexels-photo-32271502.jpeg?auto=compress&cs=tinysrgb&w=1920"
          grid={10}
          mouse={0.2}
          strength={0.2}
          relaxation={0.9}
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-background/50 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
        {/* LEFT — Name */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1 px-2 sm:px-0">
          <p className="text-gray-200 text-[0.65rem] sm:text-sm md:text-base tracking-[0.25em] sm:tracking-[0.4em] md:tracking-[0.5em] uppercase font-medium mb-4 sm:mb-6 leading-relaxed">
            DevOps Engineer{" "}
            <span className="text-foreground/40 text-gray-200">&amp;</span>{" "}
            FullStack Developer
          </p>
          <h1 className="font-extrabold text-foreground leading-[0.9] tracking-tight text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="block">Dhafi</span>
            <span className="block">Ihza</span>
            <span className="block">
              Al <span className="text-[#E3DBCC]">Kahfi</span>
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
