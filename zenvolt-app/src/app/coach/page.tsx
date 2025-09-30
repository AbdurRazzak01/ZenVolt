// src/app/coach/page.tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

type Msg = { role: "user" | "assistant"; text: string };

export default function CoachPage() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "assistant", text: "Hey! I’m your eco-driving coach. Ask me anything about efficient driving." }
  ]);
  const [input, setInput] = useState("");

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col border rounded-xl">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
            <div className={`inline-block rounded-2xl px-4 py-2 ${m.role === "user" ? "bg-emerald-600 text-white" : "bg-muted"}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t p-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && input.trim()) {
              setMsgs((s) => [...s, { role: "user", text: input.trim() }, { role: "assistant", text: "🚧 Coming soon: real AI coach reply." }]);
              setInput("");
            }
          }}
          placeholder="Ask for an eco-driving tip..."
          className="flex-1 rounded-md border px-3 py-2 bg-background"
        />
        <Button onClick={() => {
          if (!input.trim()) return;
          setMsgs((s) => [...s, { role: "user", text: input.trim() }, { role: "assistant", text: "🚧 Coming soon: real AI coach reply." }]);
          setInput("");
        }}>Send</Button>
      </div>
    </div>
  );
}
