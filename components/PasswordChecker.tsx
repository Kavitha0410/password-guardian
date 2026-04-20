import { useState, useMemo, useCallback } from "react";
import { Eye, EyeOff, Search, Terminal } from "lucide-react";
import { analyzePassword, checkBreach } from "@/lib/passwordAnalysis";
import { StrengthMeter } from "./StrengthMeter";
import { CriteriaChecklist } from "./CriteriaChecklist";
import { EntropyDisplay } from "./EntropyDisplay";
import { BreachAlert } from "./BreachAlert";
import { Suggestions } from "./Suggestions";
import { Button } from "@/components/ui/button";
import type { HistoryEntry } from "@/hooks/useHistory";

interface PasswordCheckerProps {
  onCheck: (strength: "weak" | "medium" | "strong" | "very-strong", breached: boolean) => void;
  onHistory?: (entry: Omit<HistoryEntry, "id" | "timestamp">) => void;
}

export function PasswordChecker({ onCheck, onHistory }: PasswordCheckerProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [breachStatus, setBreachStatus] = useState<"idle" | "checking" | "safe" | "breached">("idle");
  const [breachCount, setBreachCount] = useState(0);

  const analysis = useMemo(() => analyzePassword(password), [password]);

  const handleCheck = useCallback(async () => {
    if (password.length === 0) return;
    setBreachStatus("checking");
    const result = await checkBreach(password);
    setBreachStatus(result.breached ? "breached" : "safe");
    setBreachCount(result.count);
    const s = analysis.strength === "empty" ? "weak" : analysis.strength;
    onCheck(s, result.breached);
    onHistory?.({
      strength: s,
      breached: result.breached,
      length: analysis.length,
      entropy: analysis.entropy,
    });
  }, [password, analysis.strength, analysis.length, analysis.entropy, onCheck, onHistory]);

  const handleChange = useCallback((value: string) => {
    setPassword(value);
    setBreachStatus("idle");
  }, []);

  return (
    <div className="rounded-xl border border-border bg-card p-6 space-y-5">
      <div className="flex items-center gap-2 mb-1">
        <Terminal className="h-4 w-4 text-primary" />
        <span className="text-xs font-mono text-primary tracking-wider uppercase">Password Analysis</span>
      </div>

      <div>
        <label htmlFor="password-input" className="block text-sm font-medium text-muted-foreground mb-2">
          Enter Password
        </label>
        <div className="relative">
          <input
            id="password-input"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Type a password to analyze…"
            className="w-full rounded-lg border border-border bg-secondary px-4 py-3 pr-28 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            autoComplete="off"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
            <Button
              size="sm"
              onClick={handleCheck}
              disabled={password.length === 0 || breachStatus === "checking"}
              className="h-8 px-3 text-xs font-semibold"
            >
              <Search className="h-3.5 w-3.5 mr-1" />
              Breach Check
            </Button>
          </div>
        </div>
      </div>

      <StrengthMeter analysis={analysis} />
      <CriteriaChecklist analysis={analysis} />
      <EntropyDisplay analysis={analysis} />
      <Suggestions suggestions={analysis.suggestions} />
      <BreachAlert status={breachStatus} count={breachCount} />
    </div>
  );
}
