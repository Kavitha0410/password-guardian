import { useState, useCallback } from "react";

export interface HistoryEntry {
  id: string;
  strength: "weak" | "medium" | "strong" | "very-strong";
  breached: boolean;
  length: number;
  entropy: number;
  timestamp: number;
}

const DEMO_HISTORY: HistoryEntry[] = [
  { id: "d1", strength: "weak", breached: true, length: 6, entropy: 28, timestamp: Date.now() - 3600000 * 2 },
  { id: "d2", strength: "strong", breached: false, length: 14, entropy: 82, timestamp: Date.now() - 3600000 },
  { id: "d3", strength: "medium", breached: false, length: 9, entropy: 52, timestamp: Date.now() - 1800000 },
  { id: "d4", strength: "very-strong", breached: false, length: 20, entropy: 118, timestamp: Date.now() - 600000 },
  { id: "d5", strength: "weak", breached: true, length: 5, entropy: 23, timestamp: Date.now() - 300000 },
];

const MAX_ENTRIES = 20;

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem("pwd-checker-history");
      if (saved) return JSON.parse(saved);
      localStorage.setItem("pwd-checker-history", JSON.stringify(DEMO_HISTORY));
      return DEMO_HISTORY;
    } catch {
      return DEMO_HISTORY;
    }
  });

  const addEntry = useCallback((entry: Omit<HistoryEntry, "id" | "timestamp">) => {
    setHistory((prev) => {
      const next = [
        { ...entry, id: crypto.randomUUID(), timestamp: Date.now() },
        ...prev,
      ].slice(0, MAX_ENTRIES);
      localStorage.setItem("pwd-checker-history", JSON.stringify(next));
      return next;
    });
  }, []);

  return { history, addEntry };
}
