"use client";
import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getContract } from "@/lib/tron";
import preAbi from "@/abis/PRERegistry.json";

const PRE_ADDR = process.env.NEXT_PUBLIC_PRE_REGISTRY_ADDRESS!;

type Row = {
  dataHash: string;
  savedKg: number;
  vehicleIdHex: string;
  orgIdHex: string;
  model: string;
  time: number;
  uri: string;
};

export default function OrgRecentAtts() {
  const [rows, setRows] = useState<Row[]>([]);
  const [busy, setBusy] = useState(false);

  const fetchRows = async () => {
    setBusy(true);
    try {
      const c = await getContract(preAbi, PRE_ADDR);
      const total = Number(await c.totalAttestations().call());
      const take = Math.min(total, 50);
      const idxs = Array.from({ length: take }, (_, i) => total - 1 - i);
      const hashes = await Promise.all(idxs.map((i) => c.attestationHashByIndex(i).call()));
      const atts = await Promise.all(hashes.map((h) => c.getAttestation(h).call()));
      const mapped: Row[] = atts.map((a: any) => ({
        dataHash: (a.dataHash ?? a[0]).toString(),
        uri: (a.uri ?? a[1]).toString(),
        savedKg: Number(a.savedKg ?? a[2]) || 0,
        orgIdHex: (a.orgId ?? a[3]).toString(),
        vehicleIdHex: (a.vehicleId ?? a[4]).toString(),
        model: (a.modelVersion ?? a[5]).toString(),
        time: Number(a.timestamp ?? a[6]) || 0,
      }));
      setRows(mapped);
    } catch (e) {
      console.error(e);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => { fetchRows(); }, []);

  const totalSaved = useMemo(() => rows.reduce((acc, r) => acc + r.savedKg, 0), [rows]);

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Recent Fleet PRE Attestations</div>
          <div className="text-xs text-muted-foreground">
            {rows.length ? `${rows.length} records · total saved ${totalSaved} kg` : "No data yet"}
          </div>
        </div>
        <Button size="sm" onClick={fetchRows} disabled={busy}>{busy ? "Refreshing…" : "Refresh"}</Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-muted-foreground">
            <tr className="text-left">
              <th className="py-2 pr-4">Saved (kg)</th>
              <th className="py-2 pr-4">Vehicle (hash)</th>
              <th className="py-2 pr-4">Org (hash)</th>
              <th className="py-2 pr-4">Model</th>
              <th className="py-2 pr-4">Evidence</th>
              <th className="py-2 pr-4">Time</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td className="py-4 text-muted-foreground" colSpan={6}>No data yet.</td></tr>
            ) : rows.map((r) => (
              <tr key={r.dataHash} className="border-t">
                <td className="py-2 pr-4 font-medium">{r.savedKg.toLocaleString()}</td>
                <td className="py-2 pr-4 font-mono text-xs">{(r.vehicleIdHex).slice(0,12)}…</td>
                <td className="py-2 pr-4 font-mono text-xs">{(r.orgIdHex).slice(0,12)}…</td>
                <td className="py-2 pr-4">{r.model}</td>
                <td className="py-2 pr-4">
                  {r.uri ? <a className="text-blue-600 hover:underline" href={r.uri} target="_blank">view</a> : <span className="text-muted-foreground">—</span>}
                </td>
                <td className="py-2 pr-4 text-xs">{r.time ? new Date(r.time * 1000).toLocaleString() : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
