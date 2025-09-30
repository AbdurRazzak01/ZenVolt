"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { getContract } from "@/lib/tron";
import abi from "@/abis/PRERegistry.json";

const PRE_ADDR = process.env.NEXT_PUBLIC_PRE_REGISTRY_ADDRESS!;
type Att = {
  dataHash: string;
  uri: string;
  savedKg: string;
  orgId: string;
  vehicleId: string;
  modelVersion: string;
  timestamp: string;
};

export default function AttestationsTable() {
  const [rows, setRows] = useState<Att[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const c = await getContract(abi, PRE_ADDR);
        const total = Number(await c.totalAttestations().call());
        const take = Math.min(total, 20);  // latest 20
        const indices = Array.from({ length: take }, (_, i) => total - 1 - i);
        const hashes = await Promise.all(indices.map(i => c.attestationHashByIndex(i).call()));
        const atts = await Promise.all(hashes.map(h => c.getAttestation(h).call()));
        // normalize (TronWeb returns array-like object)
        const normalized = atts.map((a: any) => ({
          dataHash: a.dataHash ?? a[0],
          uri: a.uri ?? a[1],
          savedKg: String(a.savedKg ?? a[2]),
          orgId: a.orgId ?? a[3],
          vehicleId: a.vehicleId ?? a[4],
          modelVersion: a.modelVersion ?? a[5],
          timestamp: String(a.timestamp ?? a[6]),
        }));
        setRows(normalized);
      } catch (e) {
        console.error(e);
      } finally { setLoading(false); }
    })();
  }, []);

  return (
    <Card className="p-6">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-sm font-medium">Recent PRE Attestations</div>
        <div className="text-xs text-muted-foreground">{rows.length} shown</div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-muted-foreground">
            <tr className="text-left">
              <th className="py-2 pr-4">Saved (kg)</th>
              <th className="py-2 pr-4">Model</th>
              <th className="py-2 pr-4">VehicleId</th>
              <th className="py-2 pr-4">OrgId</th>
              <th className="py-2 pr-4">Evidence</th>
              <th className="py-2 pr-4">Time</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="py-4 text-muted-foreground" colSpan={6}>Loading…</td></tr>
            ) : rows.length === 0 ? (
              <tr><td className="py-4 text-muted-foreground" colSpan={6}>No attestations yet.</td></tr>
            ) : rows.map((r) => (
              <tr key={r.dataHash} className="border-t">
                <td className="py-2 pr-4 font-medium">{Number(r.savedKg).toLocaleString()}</td>
                <td className="py-2 pr-4">{r.modelVersion}</td>
                <td className="py-2 pr-4 text-xs">{r.vehicleId.slice(0,10)}…</td>
                <td className="py-2 pr-4 text-xs">{r.orgId.slice(0,10)}…</td>
                <td className="py-2 pr-4">
                  {r.uri ? <a className="text-blue-600 hover:underline" href={r.uri} target="_blank">view</a> : <span className="text-muted-foreground">—</span>}
                </td>
                <td className="py-2 pr-4 text-xs">
                  {new Date(Number(r.timestamp) * 1000).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
