"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type Member = {
  id: string;
  role: "Policy" | "Finance" | "Technology" | "Operations" | "PR";
  emoji: string;
  color: string; // Tailwind text color e.g. "text-emerald-600"
};

export type Message = {
  id: string;
  memberId: string;
  role: Member["role"];
  text: string;
  t: number; // timestamp
};

export type Decision = {
  title: string;
  summary: string;
  actions: { title: string; impact: string; eta: string }[];
  kpis: { label: string; value: string }[];
};

type Status = "idle" | "debating" | "complete" | "stopped";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function useDebate(initialPrompt?: string) {
  const [prompt, setPrompt] = useState(
    initialPrompt ?? "We have a limited budget. How can we cut fleet emissions by 20% in 6 months on the Nile testnet pilot?"
  );
  const members: Member[] = useMemo(
    () => [
      { id: "policy", role: "Policy", emoji: "📜", color: "text-emerald-600 dark:text-emerald-400" },
      { id: "finance", role: "Finance", emoji: "💹", color: "text-sky-600 dark:text-sky-400" },
      { id: "technology", role: "Technology", emoji: "🧠", color: "text-violet-600 dark:text-violet-400" },
      { id: "operations", role: "Operations", emoji: "⚙️", color: "text-amber-600 dark:text-amber-400" },
      { id: "pr", role: "PR", emoji: "📣", color: "text-rose-600 dark:text-rose-400" },
    ],
    []
  );

  const [messages, setMessages] = useState<Message[]>([]);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const timers = useRef<number[]>([]);
  const [decision, setDecision] = useState<Decision | null>(null);

  function clearTimers() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }

  function reset() {
    clearTimers();
    setMessages([]);
    setSpeakingId(null);
    setDecision(null);
    setStatus("idle");
  }

  function stop() {
    clearTimers();
    setSpeakingId(null);
    setStatus("stopped");
  }

  function scriptLines(p: string) {
    const brief = p.trim().replace(/\s+/g, " ").slice(0, 240);
    return [
      { id: "policy", text: `Regulatory baseline: target 20% reduction is aligned with upcoming urban low-emission zones. Prioritize immediate wins: idle-time limits and eco-routing.` },
      { id: "finance", text: `Budget view: allocate 40% to software (eco-routing, coaching), 30% to incentives (ZVOLT rewards), 30% to maintenance (tire pressure & servicing). ROI in < 6 months.` },
      { id: "technology", text: `Tech plan: stream telematics to PRE, run ML to benchmark vs. standard cycles, mint ZVOLT for saved kg. Integrate TronLink for drivers and org dashboards.` },
      { id: "operations", text: `Rollout: 2-week pilot (10 vehicles), then fleet-wide. Driver training via in-app coach; weekly reports. Set hard caps on idle and speed variance.` },
      { id: "pr", text: `Narrative: “Proof of Savings” on-chain. Share real-time progress and badges. Celebrate top eco-drivers publicly. Transparent impact metrics.` },
      { id: "policy", text: `Compliance: map PRE attestations to audit docs. Keep evidence URIs (IPFS) for legal reviews.` },
      { id: "finance", text: `Incentives: ZVOLT per kg saved with weekly caps; add team bonuses to avoid gaming.` },
      { id: "technology", text: `Guardrails: rate-limit oracle writes, sign payloads, and monitor anomalies.` },
      { id: "operations", text: `Risk: driver adoption. Mitigate with micro-tips, streaks, and a soft weekly target that ramps.` },
      { id: "pr", text: `Launch plan: pilot story → mid-point metrics → final case study with verified PRE and carbon badges.` },
      { id: "technology", text: `Summary: the stack is ready. Start with the prompt: “${brief}”.` },
    ];
  }

  function start() {
    if (status === "debating") return;
    clearTimers();
    setMessages([]);
    setDecision(null);
    setStatus("debating");

    const lines = scriptLines(prompt);
    const total = lines.length;
    lines.forEach((ln, i) => {
      const t = window.setTimeout(() => {
        setSpeakingId(ln.id);
        setMessages((prev) => [
          ...prev,
          { id: uid(), memberId: ln.id, role: members.find((m) => m.id === ln.id)!.role, text: ln.text, t: Date.now() },
        ]);
        // end speaking shortly after
        const t2 = window.setTimeout(() => {
          if (i === total - 1) {
            setSpeakingId(null);
            setStatus("complete");
          } else {
            setSpeakingId(null);
          }
        }, 1200 + Math.random() * 600);
        timers.current.push(t2);
      }, 600 + i * (1100 + Math.random() * 500));
      timers.current.push(t);
    });
  }

  function finalize() {
    // simple synthesized decision; replace with real AI output later
    const actions = [
      { title: "Enable eco-routing + idle caps", impact: "8–12% CO₂ cut", eta: "Week 1–2" },
      { title: "Deploy PRE + ZVOLT incentives", impact: "5–8% behavioral gain", eta: "Week 2–4" },
      { title: "Maintenance & tire program", impact: "2–4% efficiency", eta: "Week 1–4" },
      { title: "AI coach (micro-tips)", impact: "3–5% driver lift", eta: "Weekly" },
    ];
    const kpis = [
      { label: "Target Reduction", value: "≥ 20% CO₂" },
      { label: "Pilot Size", value: "10 vehicles" },
      { label: "Timeline", value: "6 weeks" },
      { label: "Incentive Budget", value: "30% of pool" },
    ];
    setDecision({
      title: "Consensus Plan: 20% CO₂ Reduction in 6 Weeks",
      summary:
        "The council recommends a software-first rollout: eco-routing and idle caps, on-chain attestations (PRE) + ZVOLT incentives, and lightweight driver coaching, with weekly metrics and public wins.",
      actions,
      kpis,
    });
  }

  useEffect(() => () => clearTimers(), []);

  return {
    prompt,
    setPrompt,
    members,
    messages,
    speakingId,
    status,
    decision,
    start,
    stop,
    reset,
    finalize,
  };
}
