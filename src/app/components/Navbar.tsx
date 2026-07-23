"use client";

import { useRouter } from "next/navigation";
import SpecularButton from "./SpecularButton";

type NavItem = {
  label: string;
  target?: string;
  href?: string;
};

const navItems: NavItem[] = [
  { label: "Home", target: "home" },
  { label: "About", target: "about" },
  { label: "Tech", target: "tech" },
  { label: "Projects", target: "projects" },
  { label: "Experience", target: "experience" },
  { label: "Connect", target: "connect" },
];

export default function Navbar() {
  const router = useRouter();

  const handleClick = (item: NavItem) => {
    if (item.href) {
      router.push(item.href);
      return;
    }
    if (item.target) {
      const el = document.getElementById(item.target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-1.5rem)] sm:w-auto max-w-[calc(100vw-1.5rem)]">
      <div className="flex items-center justify-center gap-0.5 sm:gap-1 px-1.5 py-1.5 sm:px-2 sm:py-2 rounded-2xl bg-background/40 backdrop-blur-md border border-foreground/10 shadow-[0_8px_24px_rgba(0,0,0,0.4)] overflow-x-auto no-scrollbar">
        {navItems.map((item) => (
          <SpecularButton
            key={item.label}
            size="sm"
            radius={12}
            textColor="#ededed"
            lineColor="#ffffff"
            baseColor="#3a3a3a"
            tint="#000000"
            tintOpacity={0.25}
            blur={6}
            onClick={() => handleClick(item)}
          >
            <span className="text-xs sm:text-sm">{item.label}</span>
          </SpecularButton>
        ))}
      </div>
    </nav>
  );
}
