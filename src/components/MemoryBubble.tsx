import type { CSSProperties } from "react";
import type { MemoryEntry } from "../types/memory";

interface MemoryBubbleProps {
  entry?: MemoryEntry;
  excerpt?: string;
  caption?: string;
  index: number;
  isDemo?: boolean;
  onOpen?: (entry: MemoryEntry) => void;
}

function formatBubbleDate(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short"
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function getBubbleStyle(index: number): CSSProperties {
  const rotations = [-1.1, 0.8, -0.4, 1, -0.7, 0.5, -0.2];
  const offsets = [0, 2, -1, 3, 1, -2, 2];
  const positions = [
    { left: "0%", top: "24px", width: "clamp(132px, 46%, 166px)", height: "128px" },
    { left: "52%", top: "6px", width: "clamp(112px, 39%, 140px)", height: "112px" },
    { left: "46%", top: "154px", width: "clamp(128px, 44%, 156px)", height: "122px" },
    { left: "9%", top: "198px", width: "clamp(112px, 38%, 138px)", height: "108px" },
    { left: "62%", top: "238px", width: "clamp(112px, 36%, 136px)", height: "106px" },
    { left: "24%", top: "318px", width: "clamp(118px, 40%, 146px)", height: "112px" },
    { left: "56%", top: "368px", width: "clamp(122px, 42%, 152px)", height: "118px" }
  ];
  const radii = ["58% 42% 48% 52%", "46% 54% 55% 45%", "52% 48% 44% 56%", "44% 56% 50% 50%"];
  const position = positions[index % positions.length];

  return {
    "--bubble-rotate": `${rotations[index % rotations.length]}deg`,
    "--bubble-offset": `${offsets[index % offsets.length]}px`,
    "--bubble-radius": radii[index % radii.length],
    "--bubble-duration": `${9 + (index % 5)}s`,
    "--bubble-delay": `${index * -1.7}s`,
    "--bubble-left": position.left,
    "--bubble-top": position.top,
    "--bubble-width": position.width,
    "--bubble-height": position.height
  } as CSSProperties;
}

export function MemoryBubble({ entry, excerpt, caption, index, isDemo = false, onOpen }: MemoryBubbleProps) {
  const bubbleExcerpt = excerpt ?? entry?.excerpt ?? "";
  const bubbleCaption = caption ?? (entry ? formatBubbleDate(entry.date) : "");
  const className = `memory-bubble is-tone-${index % 4} ${isDemo ? "is-demo" : ""}`;
  const label = isDemo
    ? `Sample little note: ${bubbleExcerpt}`
    : `Memory from ${bubbleCaption}: ${bubbleExcerpt}`;

  if (!entry || !onOpen) {
    return (
      <div className={className} style={getBubbleStyle(index)} role="note" aria-label={label}>
        <span className="memory-bubble-text">{bubbleExcerpt}</span>
        <span className="memory-bubble-date">{bubbleCaption}</span>
      </div>
    );
  }

  return (
    <button
      className={className}
      type="button"
      style={getBubbleStyle(index)}
      aria-label={label}
      onClick={() => onOpen(entry)}
    >
      <span className="memory-bubble-text">{bubbleExcerpt}</span>
      <span className="memory-bubble-date">{bubbleCaption}</span>
    </button>
  );
}
