import { AlertTriangle, ShieldCheck, Loader2 } from "lucide-react";

interface BreachAlertProps {
  status: "idle" | "checking" | "safe" | "breached";
  count: number;
}

export function BreachAlert({ status, count }: BreachAlertProps) {
  if (status === "idle") return null;

  if (status === "checking") {
    return (
      <div className="rounded-lg border border-border bg-secondary p-4 flex items-center gap-3">
        <Loader2 className="h-5 w-5 text-primary animate-spin" />
        <span className="text-sm text-muted-foreground">Checking breach databases…</span>
      </div>
    );
  }

  if (status === "breached") {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 flex items-start gap-3 glow-danger">
        <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-destructive">Password Compromised!</p>
          <p className="text-xs text-muted-foreground mt-1">
            This password has appeared in <span className="font-mono font-bold text-destructive">{count.toLocaleString()}</span> data breaches. Do not use it.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-success/30 bg-success/10 p-4 flex items-start gap-3 glow-primary">
      <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold text-success">No Breaches Found</p>
        <p className="text-xs text-muted-foreground mt-1">
          This password was not found in known breach databases.
        </p>
      </div>
    </div>
  );
}
