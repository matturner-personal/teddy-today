import { useEffect, useMemo, useRef, useState } from "react";
import type { ActivityIdea } from "../types/content";
import { TextAction } from "./TextAction";

interface DailyActivityProps {
  activity: ActivityIdea;
  ideas: ActivityIdea[];
}

export function DailyActivity({ activity, ideas }: DailyActivityProps) {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const orderedIdeas = useMemo(() => {
    const start = ideas.findIndex((idea) => idea.id === activity.id);
    if (start < 0) {
      return ideas;
    }

    return [...ideas.slice(start), ...ideas.slice(0, start)];
  }, [activity.id, ideas]);
  const current = orderedIdeas[index] ?? activity;

  useEffect(() => {
    setIndex(0);
  }, [activity.id]);

  function showAnotherIdea() {
    setIndex((currentIndex) => (currentIndex + 1) % Math.max(orderedIdeas.length, 1));
    // The button sits at the end of a tall card, so bring the new title back into view.
    const phonePage = sectionRef.current?.closest(".phone-scroll");

    if (phonePage) {
      phonePage.scrollTop = 0;
    } else {
      sectionRef.current?.scrollIntoView({ block: "start" });
    }
  }

  return (
    <section ref={sectionRef} className="story-section activity-section" aria-labelledby="activity-heading">
      <div className="activity-panel" key={current.id}>
        <div className="activity-copy">
          <p className="micro-label">Try this today</p>
          <h2 id="activity-heading">{current.title}</h2>
          <p>{current.body}</p>
          {current.metadata ? (
            <ul className="metadata-list" aria-label="Activity details">
              {current.metadata.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          <div className="activity-details">
            <div>
              <h3>What to do</h3>
              <ol className="numbered-steps">
                {current.whatToDo.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="activity-why">
              <h3>Why it helps</h3>
              <p>{current.whyItHelps}</p>
            </div>
            <div className="activity-needs">
              <h3>What is needed</h3>
              <p>{current.whatYouNeed.join(", ")}</p>
            </div>
            {current.safetyNotes ? (
              <div className="activity-care">
                <h3>Keep in mind</h3>
                <p>{current.safetyNotes}</p>
              </div>
            ) : null}
          </div>
          <TextAction onClick={showAnotherIdea}>
            Another idea
          </TextAction>
        </div>
      </div>
    </section>
  );
}
