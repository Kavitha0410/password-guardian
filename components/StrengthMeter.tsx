import { motion } from "framer-motion";
import type { PasswordAnalysis } from "@/lib/passwordAnalysis";

interface StrengthMeterProps {
  analysis: PasswordAnalysis;
}

const config = {
  empty: { label: "Enter a password", color: "text-muted-foreground", bar: "bg-muted" },
  weak: { label: "Weak", color: "text-destructive", bar: "gradient-danger" },
  medium: { label: "Medium", color: "text-warning", bar: "gradient-warning" },
  strong: { label: "Strong", color: "text-success", bar: "gradient-cyber" },
  "very-strong": { label: "Very Strong", color: "text-primary", bar: "gradient-cyber" },
} as const;

export function StrengthMeter({ analysis }: StrengthMeterProps) {
  const { strength, strengthPercent } = analysis;
  const c = config[strength];

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-muted-foreground">Strength</span>
        <span className={`text-sm font-bold font-mono ${c.color}`}>{c.label}</span>
      </div>
      <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${c.bar}`}
          initial={{ width: 0 }}
          animate={{ width: `${strengthPercent}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          style={strength === "very-strong" ? { boxShadow: "0 0 12px hsl(160 100% 45% / 0.6)" } : undefined}
        />
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
        <span>Weak</span>
        <span>Medium</span>
        <span>Strong</span>
        <span>Very Strong</span>
      </div>
    </div>
  );
}
