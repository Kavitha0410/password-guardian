import { Clock, ShieldAlert, ShieldCheck, ShieldX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { HistoryEntry } from "@/hooks/useHistory";

interface HistoryFeedProps {
  history: HistoryEntry[];
}

const strengthConfig = {
  weak: { label: "Weak", color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20" },
  medium: { label: "Medium", color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
  strong: { label: "Strong", color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  "very-strong": { label: "Very Strong", color: "text-primary", bg: "bg-primary/10", border: "border-primary/20" },
};

function timeAgo(ts: number): string {
  const diff = Math.max(0, Date.now() - ts);
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function HistoryFeed({ history }: HistoryFeedProps) {
  if (history.length === 0) return null;

  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4 text-primary" />
        <h3 className="text-xs font-mono text-primary tracking-wider uppercase">Recent Activity</h3>
      </div>
      <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {history.slice(0, 10).map((entry) => {
            const cfg = strengthConfig[entry.strength];
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex items-center justify-between rounded-lg border ${cfg.border} ${cfg.bg} px-4 py-3`}
              >
                <div className="flex items-center gap-3">
                  {entry.breached ? (
                    <ShieldX className="h-4 w-4 text-destructive shrink-0" />
                  ) : entry.strength === "weak" ? (
                    <ShieldAlert className="h-4 w-4 text-destructive shrink-0" />
                  ) : (
                    <ShieldCheck className={`h-4 w-4 ${cfg.color} shrink-0`} />
                  )}
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-semibold ${cfg.color}`}>{cfg.label}</span>
                      {entry.breached && (
                        <span className="text-[10px] font-mono bg-destructive/20 text-destructive px-1.5 py-0.5 rounded">
                          BREACHED
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {entry.length} chars · {entry.entropy} bits entropy
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 ml-2">{timeAgo(entry.timestamp)}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
