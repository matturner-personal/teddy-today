import type { ReactNode } from "react";

export type AppTab = "today" | "play" | "meal" | "notes";

const TABS: { id: AppTab; label: string; icon: ReactNode }[] = [
  {
    id: "today",
    label: "Today",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
      </>
    )
  },
  {
    id: "play",
    label: "Play",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12c5 0 8.5-3 8.5-8.5M20.5 12c-5 0-8.5 3-8.5 8.5" />
      </>
    )
  },
  {
    id: "meal",
    label: "Meal",
    icon: <path d="M4 11h16a8 8 0 0 1-16 0zM9 7.5c0-1.5 1-1.5 1-3M14 7.5c0-1.5 1-1.5 1-3" />
  },
  {
    id: "notes",
    label: "Notes",
    icon: <path d="m4 20 1-4L16.5 4.5l3 3L8 19zM14 7l3 3" />
  }
];

interface BottomBarProps {
  current: AppTab;
  onSelect: (tab: AppTab) => void;
}

/** Phones show one section at a time. Wider screens show the whole journal and hide this bar. */
export function BottomBar({ current, onSelect }: BottomBarProps) {
  return (
    <nav className="bottom-bar" aria-label="Sections">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          aria-current={tab.id === current ? "page" : undefined}
          onClick={() => onSelect(tab.id)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {tab.icon}
          </svg>
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
