"use client";
import { useEffect, useState } from "react";
import StatCard from "@/components/stat-card";
import { getContract, fromWei } from "@/lib/tron";
import zAbi from "@/abis/ZVoltRewards.json";
import preAbi from "@/abis/PRERegistry.json";

const Z_ADDR = process.env.NEXT_PUBLIC_ZVOLT_REWARDS_ADDRESS!;
const PRE_ADDR = process.env.NEXT_PUBLIC_PRE_REGISTRY_ADDRESS!;

export default function OrgKpis() {
  const [totalSupply, setTotalSupply] = useState<string>("—");
  const [attCount, setAttCount] = useState<number>(0);
  const [savedSum, setSavedSum] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      try {
        // ZVOLT total supply
        const z = await getContract(zAbi, Z_ADDR);
        const [raw, dec] = await Promise.all([z.totalSupply().call(), z.decimals().call()]);
        setTotalSupply(
          Number(fromWei(String(raw), Number(dec))).toLocaleString(undefined, { maximumFractionDigits: 0 })
        );

        // PRE attestations
        const pre = await getContract(preAbi, PRE_ADDR);
        const total = Number(await pre.totalAttestations().call());
        setAttCount(total);

        // Sum last <= 200 savedKg
        const take = Math.min(total, 200);
        if (take === 0) return setSavedSum(0);
        const idxs = Array.from({ length: take }, (_, i) => total - 1 - i);
        const hashes = await Promise.all(idxs.map((i) => pre.attestationHashByIndex(i).call()));
        const atts = await Promise.all(hashes.map((h) => pre.getAttestation(h).call()));
        const sum = atts.reduce((acc: number, a: any) => acc + Number(a.savedKg ?? a[2] ?? 0), 0);
        setSavedSum(sum);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard label="Total ZVOLT Minted" value={totalSupply} hint="All-time" />
      <StatCard label="PRE Attestations" value={attCount.toLocaleString()} hint="On-chain records" />
      <StatCard label="Saved Emissions (kg)" value={savedSum?.toLocaleString() ?? "—"} hint="Recent (≤200)" />
    </div>
  );
}
