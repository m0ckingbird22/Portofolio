"use client";

import { useScrollBlur } from "./useScrollBlur";

const glass =
  "bg-gradient-to-br from-white/10 via-background/25 to-background/10 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.5)] ring-1 ring-white/5 rounded-2xl";

const experiences = [
  {
    role: "Wakil Ketua",
    division: "Sport & Esport",
    org: "Student Association Government",
    date: "Jan 2025 - Jan 2026",
    points: [
      "Melaksanakan Lomba Internal di kampus",
      "Menyusun RAB untuk lomba",
      "Panitia Cakrawala Arena",
      "Panitia Cakrawala Festival",
    ],
    tags: [
      "Leadership",
      "Team Work",
      "Comunication",
      "Problem Solving",
      "Networking",
      "Sport",
    ],
  },
  {
    role: "Wakil Ketua",
    division: "Networking & Partnership",
    org: "Cakrawala Business Club",
    date: "Jun 2025 - Jun 2026",
    points: ["Melaksanakan Company Visit", "Menjalin Hubungan Bisnis "],
    tags: [
      "Leadership",
      "Team Work",
      "Comunication",
      "Problem Solving",
      "Networking",
      "Public Speaking",
      "Business",
    ],
  },
  {
    role: "Engineering",
    division: "Hobby",
    org: "-",
    date: "eternity",
    points: ["engineer"],
    tags: ["The Next ZUCK."],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen flex flex-col items-center px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="w-full max-w-7xl flex flex-col gap-3">
        <h2 className="text-foreground text-2xl sm:text-3xl md:text-4xl font-light">
          P4 - Experience
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experiences.map((exp, i) => (
            <div key={i} className={`${glass} p-6 md:p-8 flex flex-col gap-5`}>
              <div>
                <h3 className="text-foreground text-xl font-bold">
                  {exp.role}
                </h3>
                <p className="text-foreground/60 text-sm mt-1">
                  Divisi : {exp.division}
                </p>
                <p className="text-foreground/80 text-base font-medium mt-3">
                  {exp.org}
                </p>
                <p className="text-foreground/50 text-sm mt-1">{exp.date}</p>
              </div>
              <ul className="space-y-2 text-foreground/75 text-sm leading-relaxed">
                {exp.points.map((p, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="text-foreground/40 shrink-0">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {exp.tags.map((t, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 rounded-full text-xs border border-white/15 bg-white/5 text-foreground/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
