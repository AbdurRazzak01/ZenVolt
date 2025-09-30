import ExplorerLinks from "@/components/explorer-links";
export default function SettingsPage() {
    return (
      <div className="space-y-3">
        <h1 className="text-xl font-semibold">Settings</h1>
        <div className="text-sm">
          Network: <span className="font-mono">TRON Nile</span>
        </div>
        <div className="text-sm">
          ZVOLT: <span className="font-mono">{process.env.NEXT_PUBLIC_ZVOLT_REWARDS_ADDRESS}</span>
        </div>
        <div className="text-sm">
          PRE: <span className="font-mono">{process.env.NEXT_PUBLIC_PRE_REGISTRY_ADDRESS}</span>
        </div>
        <div className="text-sm">
          CarbonBadge: <span className="font-mono">{process.env.NEXT_PUBLIC_CARBON_BADGE_ADDRESS}</span>
        </div>
        <ExplorerLinks />

        {process.env.NEXT_PUBLIC_TREASURY_ADDRESS && (
          <div className="text-sm">
            Treasury: <span className="font-mono">{process.env.NEXT_PUBLIC_TREASURY_ADDRESS}</span>
          </div>
        )}
      </div>
    );
  }
  