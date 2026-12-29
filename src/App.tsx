import { useEffect, useMemo, useState } from "react";
import { AgeHero } from "./components/AgeHero";
import { AppShell } from "./components/AppShell";
import { BottomBar, type AppTab } from "./components/BottomBar";
import { DailyActivity } from "./components/DailyActivity";
import { DailyMasthead } from "./components/DailyMasthead";
import { DailyMemory } from "./components/DailyMemory";
import { DevelopmentInsight } from "./components/DevelopmentInsight";
import { LanguagePrompt } from "./components/LanguagePrompt";
import { LittleNotesSheet } from "./components/LittleNotesSheet";
import { MealSuggestion } from "./components/MealSuggestion";
import { MemoryBubbleField } from "./components/MemoryBubbleField";
import { MemoryDetailSheet } from "./components/MemoryDetailSheet";
import { ParentReflection } from "./components/ParentReflection";
import { SettingsSheet } from "./components/SettingsSheet";
import { DEFAULT_CHILD_PROFILE, type ChildProfile } from "./config/profile";
import {
  activities,
  developmentInsights,
  languagePrompts,
  meals,
  parentNotes,
  reflectionPrompts
} from "./content";
import { useDailyContent } from "./hooks/useDailyContent";
import { useNow } from "./hooks/useNow";
import { getEligibleContentForAge } from "./utils/contentSelection";
import { calculateExactAge, formatCurrentDate } from "./utils/age";
import { downloadFile } from "./utils/download";
import { exportMemoryEntriesAsText } from "./utils/memoryExport";
import {
  deleteMemoryEntry,
  getMemoryEntries,
  updateMemoryEntry
} from "./utils/memoryStorage";
import { formatDateKeyInTimeZone } from "./utils/timeZone";
import {
  clearDailyNote,
  clearRecentContentHistory,
  loadProfile,
  saveProfile
} from "./utils/storage";
import type { MemoryEntry } from "./types/memory";

export default function App() {
  const [profile, setProfile] = useState<ChildProfile>(() => loadProfile(DEFAULT_CHILD_PROFILE));
  const [tab, setTab] = useState<AppTab>("today");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [littleNotesOpen, setLittleNotesOpen] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState<MemoryEntry | undefined>(undefined);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);
  const [noteResetKey, setNoteResetKey] = useState(0);
  const [memoryEntries, setMemoryEntries] = useState<MemoryEntry[]>(() => getMemoryEntries());
  const [returnToLittleNotes, setReturnToLittleNotes] = useState(false);
  const referenceDate = useNow(60_000);

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  const age = useMemo(() => calculateExactAge(profile, referenceDate), [profile, referenceDate]);
  const dateKey = useMemo(
    () => formatDateKeyInTimeZone(referenceDate, profile.birthTimeZone),
    [profile.birthTimeZone, referenceDate]
  );
  const dateLabel = useMemo(() => formatCurrentDate(profile, referenceDate), [profile, referenceDate]);
  const ageMonths = age.totalCalendarMonths;

  const insight =
    useDailyContent("developmentInsights", developmentInsights, ageMonths, dateKey, historyRefreshKey) ??
    developmentInsights[0];
  const activity =
    useDailyContent("activities", activities, ageMonths, dateKey, historyRefreshKey) ?? activities[0];
  const meal = useDailyContent("meals", meals, ageMonths, dateKey, historyRefreshKey) ?? meals[0];
  const language =
    useDailyContent("languagePrompts", languagePrompts, ageMonths, dateKey, historyRefreshKey) ??
    languagePrompts[0];
  const reflection =
    useDailyContent("reflectionPrompts", reflectionPrompts, ageMonths, dateKey, historyRefreshKey) ??
    reflectionPrompts[0];
  const parentNote =
    useDailyContent("parentNotes", parentNotes, ageMonths, dateKey, historyRefreshKey) ?? parentNotes[0];
  const currentMemory = useMemo(
    () => memoryEntries.find((entry) => entry.date === dateKey),
    [dateKey, memoryEntries]
  );
  const eligibleActivities = useMemo(() => {
    const eligible = getEligibleContentForAge(activities, ageMonths);
    return eligible.length > 0 ? eligible : activities;
  }, [ageMonths]);

  function handleSelectTab(nextTab: AppTab) {
    setTab(nextTab);
    // A new section opens at its top straight away; tapping the open one glides back up.
    window.scrollTo({ top: 0, behavior: nextTab === tab ? "auto" : "instant" });
  }

  function handleResetNote() {
    clearDailyNote(dateKey);
    if (currentMemory) {
      deleteMemoryEntry(currentMemory.id);
      setMemoryEntries(getMemoryEntries());
    }
    setNoteResetKey((current) => current + 1);
  }

  function handleClearHistory() {
    clearRecentContentHistory();
    setHistoryRefreshKey((current) => current + 1);
  }

  function handleMemorySaved(entry: MemoryEntry) {
    clearDailyNote(entry.date);
    setMemoryEntries(getMemoryEntries());
  }

  function handleOpenMemory(entry: MemoryEntry) {
    setReturnToLittleNotes(littleNotesOpen);
    setSelectedMemory(entry);
    setLittleNotesOpen(false);
  }

  function handleCloseMemory() {
    setSelectedMemory(undefined);
    setLittleNotesOpen(returnToLittleNotes);
  }

  function handleUpdateMemory(id: string, response: string) {
    const updated = updateMemoryEntry(id, response);

    if (updated) {
      const entries = getMemoryEntries();
      setMemoryEntries(entries);
      setSelectedMemory(updated);
    }
  }

  function handleDeleteMemory(id: string) {
    deleteMemoryEntry(id);
    setMemoryEntries(getMemoryEntries());
    handleCloseMemory();
  }

  async function handleExportLittleNotes(): Promise<string> {
    const entries = getMemoryEntries();

    if (entries.length === 0) {
      return "No little notes yet.";
    }

    const text = exportMemoryEntriesAsText(entries);

    try {
      await navigator.clipboard.writeText(text);
      return "Copied Little Notes as text.";
    } catch {
      downloadFile("teddy-little-notes.txt", text, "text/plain");
      return "Downloaded Little Notes as text.";
    }
  }

  return (
    <AppShell motionPreference={profile.motionPreference} tab={tab}>
      <main className="daily-layout">
        <div className="daily-portrait">
          <DailyMasthead profile={profile} dateLabel={dateLabel} age={age} onSettings={() => setSettingsOpen(true)} />
          <AgeHero profile={profile} />
        </div>
        <div className="daily-editorial">
          <DevelopmentInsight insight={insight} />
          <DailyActivity activity={activity} ideas={eligibleActivities} />
          <MealSuggestion meal={meal} />
          <LanguagePrompt prompt={language} />
          <DailyMemory
            prompt={reflection}
            dateKey={dateKey}
            profile={profile}
            childAgeSummary={age.accessibleSummary}
            memoryEntry={currentMemory}
            resetKey={noteResetKey}
            onMemorySaved={handleMemorySaved}
            onViewLittleNotes={() => setLittleNotesOpen(true)}
          />
          <MemoryBubbleField
            entries={memoryEntries}
            onOpenMemory={handleOpenMemory}
            onViewAll={() => setLittleNotesOpen(true)}
          />
          <ParentReflection note={parentNote} />
        </div>
      </main>
      <BottomBar current={tab} onSelect={handleSelectTab} />
      <SettingsSheet
        open={settingsOpen}
        profile={profile}
        onClose={() => setSettingsOpen(false)}
        onChange={setProfile}
        hasTodayNote={Boolean(currentMemory)}
        onResetNote={handleResetNote}
        onClearHistory={handleClearHistory}
        onOpenLittleNotes={() => {
          setSettingsOpen(false);
          setLittleNotesOpen(true);
        }}
        onExportLittleNotes={handleExportLittleNotes}
      />
      <LittleNotesSheet
        entries={memoryEntries}
        open={littleNotesOpen}
        onClose={() => setLittleNotesOpen(false)}
        onOpenMemory={handleOpenMemory}
        onImported={() => setMemoryEntries(getMemoryEntries())}
      />
      <MemoryDetailSheet
        entry={selectedMemory}
        open={Boolean(selectedMemory)}
        onClose={handleCloseMemory}
        onUpdate={handleUpdateMemory}
        onDelete={handleDeleteMemory}
      />
    </AppShell>
  );
}
