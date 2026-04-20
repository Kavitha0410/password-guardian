import { Shield, Clock } from "lucide-react";
import type { PasswordAnalysis } from "@/lib/passwordAnalysis";

interface EntropyDisplayProps {
  analysis: PasswordAnalysis;
}

export function EntropyDisplay({ analysis }: EntropyDisplayProps) {
  if (analysis.strength === "empty") return null;

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-lg bg-secondary p-3 space-y-1">
        <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium">
          <Shield className="h-3.5 w-3.5" />
          Entropy
        </div>
        <p className="text-lg font-bold font-mono text-foreground">{analysis.entropy} bits</p>
      </div>
      <div className="rounded-lg bg-secondary p-3 space-y-1">
        <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium">
          <Clock className="h-3.5 w-3.5" />
          Crack Time
        </div>
        <p className="text-lg font-bold font-mono text-foreground">{analysis.crackTime}</p>
      </div>
    </div>
  );
}
