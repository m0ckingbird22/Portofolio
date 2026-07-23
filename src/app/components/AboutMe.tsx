"use client";
import Image from "next/image";

const glass =
  "bg-gradient-to-br from-white/10 via-background/25 to-background/10 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.5)] ring-1 ring-white/5 rounded-2xl";

export default function AboutMe() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="w-full max-w-6xl flex flex-col gap-3">
        <h2 className="text-foreground text-2xl sm:text-3xl md:text-4xl font-light">
          P1 - About
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:gap-6 md:auto-rows-fr">
          {/* Photo — left, full height */}
          <div
            className={`${glass} relative md:row-span-2 aspect-[4/5] md:aspect-auto overflow-hidden min-h-[320px] sm:min-h-[400px]`}
          >
            <Image
              src="/img/profile.jpeg"
              alt="Dhafi Ihza Al Kahfi"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/10 pointer-events-none" />
          </div>

          {/* About — middle top */}
          <div className={`${glass} p-6 md:p-8 flex flex-col justify-center`}>
            <h3 className="text-white text-sm tracking-[0.3em] uppercase font-medium mb-3">
              About
            </h3>
            <p className="text-foreground/75 leading-relaxed text-sm sm:text-base">
              Halo! Saya Dapi, mahasiswa Computer Science yang membangun
              aplikasi end-to-end dari backend, frontend, sampai mobile. Di luar
              coding, saya aktif di organisasi kampus dan suka ngoprek desain di
              Figma. Buat saya, developer yang baik nggak cuma jago nulis kode,
              tapi juga paham kerja tim.
            </p>
          </div>

          {/* Education — right, full height */}
          <div
            className={`${glass} p-6 md:p-8 md:row-span-2 flex flex-col justify-start`}
          >
            <h3 className="text-white text-sm tracking-[0.3em] uppercase font-medium mb-3">
              Education
            </h3>
            <div className="mb-6">
              <p className="text-foreground font-semibold text-base">
                Cakrawala University
              </p>
              <p className="text-foreground/60 text-sm">Computer Science</p>
              <p className="text-foreground/60 text-sm">S.Kom</p>
            </div>

            {/* Timeline semester 1-5 */}
            <div className="relative">
              <div className="absolute left-1 top-2 bottom-2 w-px bg-white/15" />
              <div className="space-y-5">
                {[1, 2, 3, 4, 5].map((sem) => (
                  <div key={sem} className="relative flex items-center pl-6">
                    <span className="absolute left-0 w-2 h-2 rounded-full bg-white" />
                    <p className="text-foreground text-base sm:text-lg font-medium">
                      Semester {sem}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Focus — middle bottom */}
          <div className={`${glass} p-6 md:p-8 flex flex-col justify-center`}>
            <h3 className="text-white text-sm tracking-[0.3em] uppercase font-medium mb-3">
              Focus
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Frontend",
                "Backend",
                "DevOps",
                "UI/UX",
                "API Fetching",
                "Performance",
                "Security",
                "Database",
                "Docker",
                "Machine Learning",
                "Artical Intelegence",
                "CI & CD",
              ].map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full text-xs sm:text-sm border border-white/15 bg-white/5 text-foreground/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
