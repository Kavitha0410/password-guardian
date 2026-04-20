import { BarChart3, ShieldAlert, ShieldCheck, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import type { Stats } from "@/hooks/useStats";

interface StatsDashboardProps {
  stats: Stats;
}

export function StatsDashboard({ stats }: StatsDashboardProps) {
  const s = stats ?? { totalChecked: 0, weakCount: 0, strongCount: 0, breachedCount: 0 };
  const weakPct = s.totalChecked > 0 ? Math.round(((s.weakCount ?? 0) / s.totalChecked) * 100) : 0;
  const strongPct = s.totalChecked > 0 ? Math.round(((s.strongCount ?? 0) / s.totalChecked) * 100) : 0;

  const items = [
    { icon: BarChart3, label: "Analyzed", value: (s.totalChecked ?? 0).toString(), color: "text-primary", bg: "bg-primary/10" },
    { icon: ShieldAlert, label: "Weak", value: `${weakPct}%`, color: "text-destructive", bg: "bg-destructive/10" },
    { icon: ShieldCheck, label: "Strong", value: `${strongPct}%`, color: "text-success", bg: "bg-success/10" },
    { icon: AlertTriangle, label: "Breached", value: (s.breachedCount ?? 0).toString(), color: "text-warning", bg: "bg-warning/10" },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-4">
      <h3 className="text-xs font-mono text-primary tracking-wider uppercase">Security Dashboard</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-lg ${item.bg} p-4 text-center space-y-1.5`}
          >
            <item.icon className={`h-5 w-5 mx-auto ${item.color}`} />
            <p className="text-2xl font-bold font-mono text-foreground">{item.value}</p>
            <p className="text-xs text-muted-foreground">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
