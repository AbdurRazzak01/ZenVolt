import RewardsBalanceCard from "@/components/rewards-balance-card";
import AttestationsTable from "@/components/attestations-table";
import MyAndTreasuryBalances from "@/components/my-and-treasury-balances";

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MyAndTreasuryBalances />
        <div className="p-6 border rounded-xl">
          <div className="text-sm text-muted-foreground">Eco-Driving Coach</div>
          <div className="mt-2 text-base">AI tips will appear here (Step 3).</div>
        </div>
      </div>
      <AttestationsTable />
    </div>
  );
}
