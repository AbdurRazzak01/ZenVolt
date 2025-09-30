import RewardsBalanceCard from "@/components/rewards-balance-card";
import TestMint from "@/components/test-mint";

export default function RewardsPage() {
  return (
    <div className="space-y-6">
      <RewardsBalanceCard />
      <div className="p-6 border rounded-xl">
        <div className="text-sm text-muted-foreground mb-2">Developer Tools</div>
        <TestMint />
      </div>
    </div>
  );
}
