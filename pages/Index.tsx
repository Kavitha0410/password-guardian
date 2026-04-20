import { Lock, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { PasswordChecker } from "@/components/PasswordChecker";
import { StatsDashboard } from "@/components/StatsDashboard";
import { HistoryFeed } from "@/components/HistoryFeed";
import { useStats } from "@/hooks/useStats";
import { useHistory } from "@/hooks/useHistory";

const Index = () => {
  const { stats, recordCheck } = useStats();
  const { history, addEntry } = useHistory();
  return (
    <div className="min-h-screen bg-background">
      {/* Grid background */}
      <div className="fixed inset-0 bg-[linear-gradient(hsl(160_100%_45%/0.03)_1px,transparent_1px),linear-gradient(90deg,hsl(160_100%_45%/0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      {/* Radial glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-4 py-12 space-y-8">
        {/* Header */}
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 glow-primary mx-auto">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Real-Time Password{" "}
            <span className="text-primary text-glow-primary">Security Analyzer</span>
          </h1>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Analyze password strength in real-time, calculate entropy, and check against{" "}
            <span className="text-foreground font-medium">billions of breached credentials</span>{" "}
            using the Have I Been Pwned k-anonymity API.
          </p>
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Lock className="h-3 w-3 text-primary" /> Zero-knowledge</span>
            <span className="border-l border-border pl-4 flex items-center gap-1"><Shield className="h-3 w-3 text-primary" /> SHA-1 hashed</span>
            <span className="border-l border-border pl-4 flex items-center gap-1">🔒 Never stored</span>
          </div>
        </motion.div>

        {/* Main Checker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <PasswordChecker onCheck={recordCheck} onHistory={addEntry} />
        </motion.div>

        {/* History Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          <HistoryFeed history={history} />
        </motion.div>

        {/* Stats Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <StatsDashboard stats={stats} />
        </motion.div>
        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          Breach data powered by{" "}
          <a href="https://haveibeenpwned.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            Have I Been Pwned
          </a>
          . Your password is never stored or transmitted in plain text.
        </p>
      </div>
    </div>
  );
};

export default Index;
