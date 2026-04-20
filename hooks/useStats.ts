import { useState, useCallback } from "react";

export interface Stats {
  totalChecked: number;
  weakCount: number;
  strongCount: number;
  breachedCount: number;
}

const DEMO_STATS: Stats = {
  totalChecked: 47,
  weakCount: 18,
  strongCount: 21,
  breachedCount: 9,
};

export function useStats() {
  const [stats, setStats] = useState<Stats>(() => {
    try {
      const saved = localStorage.getItem("pwd-checker-stats");
      if (saved) return JSON.parse(saved);
      // Seed with demo data
      localStorage.setItem("pwd-checker-stats", JSON.stringify(DEMO_STATS));
      return DEMO_STATS;
    } catch {
      return DEMO_STATS;
    }
  });

  const recordCheck = useCallback((strength: "weak" | "medium" | "strong" | "very-strong", breached: boolean) => {
    setStats((prev) => {
      const next: Stats = {
        totalChecked: prev.totalChecked + 1,
        weakCount: prev.weakCount + (strength === "weak" ? 1 : 0),
        strongCount: prev.strongCount + (strength === "strong" || strength === "very-strong" ? 1 : 0),
        breachedCount: prev.breachedCount + (breached ? 1 : 0),
      };
      localStorage.setItem("pwd-checker-stats", JSON.stringify(next));
      return next;
    });
  }, []);

  return { stats, recordCheck };
}
