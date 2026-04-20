import { Check, X } from "lucide-react";
import type { PasswordAnalysis } from "@/lib/passwordAnalysis";

interface CriteriaChecklistProps {
  analysis: PasswordAnalysis;
}

export function CriteriaChecklist({ analysis }: CriteriaChecklistProps) {
  const criteria = [
    { label: "8+ characters", met: analysis.length >= 8 },
    { label: "Uppercase letter", met: analysis.hasUppercase },
    { label: "Lowercase letter", met: analysis.hasLowercase },
    { label: "Number", met: analysis.hasNumbers },
    { label: "Special character", met: analysis.hasSpecial },
  ];

  return (
    <div className="grid grid-cols-2 gap-2">
      {criteria.map((c) => (
        <div key={c.label} className="flex items-center gap-2 text-sm">
          {c.met ? (
            <Check className="h-4 w-4 text-success shrink-0" />
          ) : (
            <X className="h-4 w-4 text-muted-foreground shrink-0" />
          )}
          <span className={c.met ? "text-foreground" : "text-muted-foreground"}>{c.label}</span>
        </div>
      ))}
    </div>
  );
}
