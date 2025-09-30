"use client";
import { useEffect, useState } from "react";
import StatCard from "@/components/stat-card";
import { getContract, getUserAddress } from "@/lib/tron";
import abi from "@/abis/CarbonBadge.json";

const BADGE = process.env.NEXT_PUBLIC_CARBON_BADGE_ADDRESS!;

export default function BadgesPage() {
  const [name, setName] = useState("—");
  const [sym, setSym] = useState("—");
  const [count, setCount] = useState<string>("—");

  useEffect(() => {
    (async () => {
      try {
        const c = await getContract(abi, BADGE);
        const user = await getUserAddress();
        const [n, s, bal] = await Promise.all([c.name().call(), c.symbol().call(), user ? c.balanceOf(user).call() : "0"]);
        setName(n); setSym(s);
        setCount(String(bal));
      } catch (e) { console.error(e); }
    })();
  }, []);

  return (
    <div className="space-y-4">
      <StatCard label="Badge Collection" value={`${count} ${sym}`} hint={name} />
      <div className="text-sm text-muted-foreground">Minting of badges happens when attestations meet thresholds (Step 4).</div>
    </div>
  );
}
