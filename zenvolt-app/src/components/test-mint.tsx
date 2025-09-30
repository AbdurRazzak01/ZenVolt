"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { getContract, getUserAddress } from "@/lib/tron";
import abi from "@/abis/ZVoltRewards.json";
const Z_ADDR = process.env.NEXT_PUBLIC_ZVOLT_REWARDS_ADDRESS!;

export default function TestMint() {
  const [busy, setBusy] = useState(false);
  const mint = async () => {
    try {
      setBusy(true);
      const user = await getUserAddress();
      if (!user) return toast.error("Connect wallet first");
      const c = await getContract(abi, Z_ADDR);
      const dec = Number(await c.decimals().call());
      const amt = (10n * 10n ** BigInt(dec)).toString();
      const txid = await c.mint(user, amt).send(); // TronLink prompt if you have MINTER_ROLE
      toast.success("Minted 10 ZVOLT", { description: txid });
    } catch (e: any) {
      toast.error("Mint failed", { description: e?.message ?? String(e) });
    } finally { setBusy(false); }
  };
  return <Button onClick={mint} disabled={busy}>{busy ? "Minting…" : "Mint 10 ZVOLT"}</Button>;
}
