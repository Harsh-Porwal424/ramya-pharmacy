"use client";

import { useSyncExternalStore } from "react";

/**
 * Returns the current time (refreshed every 30s) on the client, and `null`
 * during server rendering / hydration so time-dependent UI never causes a
 * hydration mismatch.
 */
const TICK_MS = 30_000;
let snapshot: number | null = null;

function subscribe(onChange: () => void) {
  const id = window.setInterval(() => {
    snapshot = Date.now();
    onChange();
  }, TICK_MS);
  return () => window.clearInterval(id);
}

function getSnapshot() {
  if (snapshot === null || Date.now() - snapshot >= TICK_MS) snapshot = Date.now();
  return snapshot;
}

const getServerSnapshot = () => null;

export function useNow(): Date | null {
  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return value === null ? null : new Date(value);
}
