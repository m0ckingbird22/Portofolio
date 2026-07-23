import type { CSSProperties, ReactElement } from "react";
import "./GlassIcons.css";

type GlassIconItem = {
  icon: ReactElement;
  color: string;
  label: string;
  customClass?: string;
};

type GlassIconsProps = {
  items?: GlassIconItem[];
  className?: string;
};

const gradientMapping: Record<string, string> = {
  glass:
    "linear-gradient(hsla(0, 0%, 100%, 0.55), hsla(220, 20%, 75%, 0.35))",
  blue: "linear-gradient(hsl(223, 90%, 50%), hsl(208, 90%, 50%))",
  purple: "linear-gradient(hsl(283, 90%, 50%), hsl(268, 90%, 50%))",
  red: "linear-gradient(hsl(3, 90%, 50%), hsl(348, 90%, 50%))",
  indigo: "linear-gradient(hsl(253, 90%, 50%), hsl(238, 90%, 50%))",
  orange: "linear-gradient(hsl(43, 90%, 50%), hsl(28, 90%, 50%))",
  green: "linear-gradient(hsl(123, 90%, 40%), hsl(108, 90%, 40%))",
  yellow: "linear-gradient(hsl(48, 90%, 55%), hsl(38, 90%, 48%))",
  cyan: "linear-gradient(hsl(193, 90%, 50%), hsl(178, 85%, 45%))",
  pink: "linear-gradient(hsl(313, 85%, 55%), hsl(298, 80%, 55%))",
  dark: "linear-gradient(hsl(220, 20%, 18%), hsl(220, 15%, 28%))",
};

export default function GlassIcons({ items = [], className = "" }: GlassIconsProps) {
  const getBackgroundStyle = (color: string): CSSProperties => {
    if (gradientMapping[color]) {
      return { background: gradientMapping[color] };
    }
    return { background: color };
  };

  return (
    <div className={`icon-btns ${className}`}>
      {items.map((item, index) => (
        <button
          key={index}
          className={`icon-btn ${item.customClass || ""}`}
          aria-label={item.label}
          type="button"
        >
          <span
            className="icon-btn__back"
            style={getBackgroundStyle(item.color)}
          />
          <span className="icon-btn__front">
            <span className="icon-btn__icon" aria-hidden="true">
              {item.icon}
            </span>
          </span>
          <span className="icon-btn__label">{item.label}</span>
        </button>
      ))}
    </div>
  );
}
