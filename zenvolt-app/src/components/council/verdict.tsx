"use client";

import { CheckCircle2, Copy, Target, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Decision } from "./use-debate";

export default function Verdict({ data }: { data: Decision }) {
  const copy = async () => {
    const text = [
      `# ${data.title}`,
      data.summary,
      "",
      "## Actions",
      ...data.actions.map((a, i) => `${i + 1}. ${a.title} — Impact: ${a.impact}, ETA: ${a.eta}`),
      "",
      "## KPIs",
      ...data.kpis.map((k) => `- ${k.label}: ${k.value}`),
    ].join("\n");
    await navigator.clipboard.writeText(text);
    toast.success("Consensus copied");
  };

  return (
    <div className="rounded-2xl overflow-hidden border">
      <div className="p-6 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-background">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wide">
              Council Consensus
            </div>
            <h3 className="mt-1 text-xl font-semibold">{data.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{data.summary}</p>
          </div>
          <Button size="sm" variant="secondary" onClick={copy}>
            <Copy className="h-4 w-4 mr-2" /> Copy
          </Button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Actions */}
        <div className="lg:col-span-2 space-y-3">
          {data.actions.map((a, i) => (
            <div key={i} className="rounded-xl border p-4 bg-background">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5" />
                <div>
                  <div className="font-medium">{a.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    <Target className="inline h-4 w-4 mr-1" /> {a.impact}
                    <span className="mx-2">·</span>
                    <Timer className="inline h-4 w-4 mr-1" /> {a.eta}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* KPIs */}
        <div className="space-y-3">
          {data.kpis.map((k, i) => (
            <div key={i} className="rounded-xl border p-4 bg-background">
              <div className="text-xs text-muted-foreground">{k.label}</div>
              <div className="mt-1 text-lg font-semibold">{k.value}</div>
              <div className="mt-2 h-1.5 w-full rounded bg-muted overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${60 + i * 10}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
