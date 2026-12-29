import type { ReactNode } from "react";
import type { MotionPreference } from "../config/profile";
import type { AppTab } from "./BottomBar";

interface AppShellProps {
  motionPreference: MotionPreference;
  tab: AppTab;
  children: ReactNode;
}

export function AppShell({ motionPreference, tab, children }: AppShellProps) {
  return (
    <div className="app-frame" data-motion={motionPreference} data-tab={tab}>
      <div className="journal-shell">{children}</div>
    </div>
  );
}
