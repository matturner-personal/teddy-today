import { useSyncExternalStore } from "react";

const phoneQuery = window.matchMedia("(max-width: 767px)");

function subscribe(onChange: () => void): () => void {
  phoneQuery.addEventListener("change", onChange);
  return () => phoneQuery.removeEventListener("change", onChange);
}

export function useIsPhone(): boolean {
  return useSyncExternalStore(subscribe, () => phoneQuery.matches);
}
