"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Message } from "./use-debate";

export default function DebateLog({ rows }: { rows: Message[] }) {
  return (
    <div className="border rounded-xl p-4 h-[52vh] overflow-y-auto bg-muted/30">
      <AnimatePresence initial={false}>
        {rows.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mb-3"
          >
            <div className="text-xs text-muted-foreground">{new Date(m.t).toLocaleTimeString()}</div>
            <div className="mt-1 inline-block rounded-2xl px-4 py-2 bg-background border shadow-sm">
              <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{m.role}</div>
              <div className="mt-1 text-sm leading-6">{m.text}</div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      {rows.length === 0 && (
        <div className="h-full grid place-items-center text-sm text-muted-foreground">
          The debate transcript will appear here.
        </div>
      )}
    </div>
  );
}
