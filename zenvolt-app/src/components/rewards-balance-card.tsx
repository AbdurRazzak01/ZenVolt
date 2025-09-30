"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { getContract, getUserAddress, fromWei } from "@/lib/tron";
import abi from "@/abis/ZVoltRewards.json";

const Z_ADDR = process.env.NEXT_PUBLIC_ZVOLT_REWARDS_ADDRESS!;

export default function RewardsBalanceCard() {
  const [value, setValue] = useState<string>("—");
  const [symbol, setSymbol] = useState<string>("ZVOLT");

  useEffect(() => {
    (async () => {
      try {
        const user = await getUserAddress();
        if (!user) return;
        const c = await getContract(abi, Z_ADDR);
        const [raw, sym, dec] = await Promise.all([
          c.balanceOf(user).call(), c.symbol().call(), c.decimals().call()
        ]);
        setSymbol(sym);
        setValue(Number(fromWei(String(raw), Number(dec))).toLocaleString(undefined, { maximumFractionDigits: 4 }));
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  return (
    <Card className="p-6">
      <div className="text-sm text-muted-foreground">Rewards balance</div>
      <div className="mt-2 text-3xl font-semibold">{value} {symbol}</div>
      <div className="mt-1 text-xs text-muted-foreground">TRON Nile</div>
    </Card>
  );
}
