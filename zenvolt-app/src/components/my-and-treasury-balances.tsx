"use client";
import { useEffect, useState } from "react";
import StatCard from "./stat-card";
import { getContract, getUserAddress, fromWei } from "@/lib/tron";
import abi from "@/abis/ZVoltRewards.json";

const Z_ADDR = process.env.NEXT_PUBLIC_ZVOLT_REWARDS_ADDRESS!;
const TREASURY = process.env.NEXT_PUBLIC_TREASURY_ADDRESS || ""; // optional

async function readBalance(addr: string) {
  const c = await getContract(abi, Z_ADDR);
  const [raw, dec, sym] = await Promise.all([c.balanceOf(addr).call(), c.decimals().call(), c.symbol().call()]);
  const val = Number(fromWei(String(raw), Number(dec)));
  return { val, sym };
}

export default function MyAndTreasuryBalances() {
  const [me, setMe] = useState<{ val: number; sym: string } | null>(null);
  const [tre, setTre] = useState<{ val: number; sym: string } | null>(null);

  useEffect(() => {
    (async () => {
      const user = await getUserAddress();
      if (user) setMe(await readBalance(user));
      if (TREASURY) setTre(await readBalance(TREASURY));
    })();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <StatCard
        label="My Balance"
        value={me ? `${me.val.toLocaleString(undefined,{maximumFractionDigits:4})} ${me.sym}` : "—"}
        hint="Connected wallet"
      />
      <StatCard
        label="Treasury"
        value={tre ? `${tre.val.toLocaleString(undefined,{maximumFractionDigits:0})} ${tre.sym}` : "—"}
        hint="Deployer/testing funds"
      />
    </div>
  );
}
