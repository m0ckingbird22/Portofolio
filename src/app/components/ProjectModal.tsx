"use client";
import { useEffect } from "react";

export type Project = {
  text: string;
  image: string;
  role?: string;
  year?: string;
  description?: string;
  whatIBuilt?: string[];
  highlights?: string[];
  tech?: string[];
  github?: string;
  demo?: string;
};

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
      style={{ animation: "fadeIn 0.2s ease-out" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.text}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
      <div
        data-lenis-prevent
        className="modal-scroll relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white/10 via-background/40 to-background/20 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
        style={{ animation: "scaleIn 0.25s cubic-bezier(0.34,1.56,0.64,1)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors"
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 2L14 14M14 2L2 14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="p-5 sm:p-8 md:p-10 flex flex-col gap-6">
          {/* Header */}
          <div>
            {(project.role || project.year) && (
              <p className="text-foreground/50 text-[0.65rem] sm:text-xs tracking-[0.3em] uppercase mb-2">
                {[project.role, project.year].filter(Boolean).join(" • ")}
              </p>
            )}
            <h3 className="text-foreground text-2xl sm:text-3xl md:text-4xl font-light leading-tight">
              {project.text}
            </h3>
          </div>

          {/* Description */}
          {project.description && (
            <p className="text-foreground/75 leading-relaxed text-sm sm:text-base">
              {project.description}
            </p>
          )}

          {/* What I Built */}
          {project.whatIBuilt && project.whatIBuilt.length > 0 && (
            <div>
              <p className="text-foreground/60 text-[0.65rem] sm:text-xs tracking-[0.3em] uppercase mb-3">
                What I Built
              </p>
              <div className="flex flex-wrap gap-2">
                {project.whatIBuilt.map((w) => (
                  <span
                    key={w}
                    className="px-3 py-1.5 rounded-full text-xs sm:text-sm border border-white/15 bg-white/5 text-foreground/85"
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div>
              <p className="text-foreground/60 text-[0.65rem] sm:text-xs tracking-[0.3em] uppercase mb-3">
                Highlights
              </p>
              <ul className="space-y-2.5">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-3 text-foreground/80 text-sm sm:text-base leading-relaxed"
                  >
                    <span className="text-foreground/40 mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-white/50" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          {project.tech && project.tech.length > 0 && (
            <div>
              <p className="text-foreground/60 text-[0.65rem] sm:text-xs tracking-[0.3em] uppercase mb-3">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs border border-white/10 bg-white/[0.03] text-foreground/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Buttons */}
          {project.github && (
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm bg-white text-background font-medium hover:bg-white/90 transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.46.11-3.05 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.83 0c2.2-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.75.81 1.2 1.84 1.2 3.1 0 4.43-2.69 5.41-5.25 5.69.42.36.79 1.08.79 2.18 0 1.58-.01 2.85-.01 3.24 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
                </svg>
                View on GitHub
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
