"use client";
import GlassIcons from "./GlassIcons";
import {
  SiJavascript,
  SiPython,
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiFlutter,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiBootstrap,
  SiPrisma,
  SiNodedotjs,
  SiGit,
  SiGithub,
  SiFigma,
  SiVscodium,
  SiSupabase,
  SiClaude,
  SiGithubcopilot,
} from "react-icons/si";

const glass =
  "bg-gradient-to-br from-white/10 via-background/25 to-background/10 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.5)] ring-1 ring-white/5 rounded-2xl";

const categories = [
  {
    title: "Language",
    colSpan: "md:col-span-2",
    gridClass: "icon-btns--lang",
    items: [
      { icon: <SiJavascript />, color: "glass", label: "JavaScript" },
      { icon: <SiPython />, color: "glass", label: "Python" },
      { icon: <SiTypescript />, color: "glass", label: "TypeScript" },
      { icon: <SiTailwindcss />, color: "glass", label: "Tailwind" },
      { icon: <SiPostgresql />, color: "glass", label: "SQL" },
      { icon: <SiFlutter />, color: "glass", label: "Flutter" },
      { icon: <SiHtml5 />, color: "glass", label: "HTML" },
      { icon: <SiCss />, color: "glass", label: "CSS" },
    ],
  },
  {
    title: "Frontend",
    colSpan: "md:col-span-2",
    gridClass: "",
    items: [
      { icon: <SiReact />, color: "glass", label: "React" },
      { icon: <SiNextdotjs />, color: "glass", label: "Next.js" },
      { icon: <SiVuedotjs />, color: "glass", label: "Vue" },
      { icon: <SiBootstrap />, color: "glass", label: "Bootstrap" },
    ],
  },
  {
    title: "Backend",
    colSpan: "md:col-span-2",
    gridClass: "",
    items: [
      { icon: <SiPython />, color: "glass", label: "Python" },
      { icon: <SiPrisma />, color: "glass", label: "Prisma ORM" },
      { icon: <SiNodedotjs />, color: "glass", label: "Node.js" },
      { icon: <SiPostgresql />, color: "glass", label: "SQL" },
    ],
  },
  {
    title: "Tools",
    colSpan: "md:col-span-3",
    gridClass: "",
    items: [
      { icon: <SiGit />, color: "glass", label: "Git" },
      { icon: <SiGithub />, color: "glass", label: "GitHub" },
      { icon: <SiFigma />, color: "glass", label: "Figma" },
      { icon: <SiVscodium />, color: "glass", label: "Visual Studio Code" },
      { icon: <SiVscodium />, color: "glass", label: "Anti Gravity" },
      { icon: <SiSupabase />, color: "glass", label: "Supabase" },
    ],
  },
  {
    title: "AI",
    colSpan: "md:col-span-3",
    gridClass: "",
    items: [
      { icon: <SiClaude />, color: "glass", label: "Claude" },
      { icon: <SiClaude />, color: "glass", label: "Claude Code CLI" },
      { icon: <SiGithubcopilot />, color: "glass", label: "GitHub Copilot" },
    ],
  },
];

export default function Tech() {
  return (
    <section
      id="tech"
      className="min-h-screen flex flex-col items-center px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="w-full max-w-7xl flex flex-col gap-3">
        <h2 className="text-foreground text-2xl sm:text-3xl md:text-4xl font-light">
          P2 - Technology
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-8">
          {categories.map((category) => (
            <div
              key={category.title}
              className={`${glass} ${category.colSpan} p-6 sm:p-8 flex flex-col items-center gap-4 sm:gap-6`}
            >
              <h3 className="text-foreground/60 text-xs sm:text-sm tracking-[0.3em] uppercase">
                {category.title}
              </h3>
              <GlassIcons
                items={category.items}
                className={category.gridClass}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
