import type { ReactNode } from "react";
import type { MotionPreference } from "../config/profile";

interface AppShellProps {
  motionPreference: MotionPreference;
  children: ReactNode;
}

export function AppShell({ motionPreference, children }: AppShellProps) {
  return (
    <div className="app-frame" data-motion={motionPreference}>
      <div className="journal-shell">{children}</div>
    </div>
  );
}
