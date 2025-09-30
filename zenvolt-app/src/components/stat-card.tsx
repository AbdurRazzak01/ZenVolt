import { Card } from "@/components/ui/card";

export default function StatCard({
  label, value, hint, right,
}: { label: string; value: React.ReactNode; hint?: string; right?: React.ReactNode; }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-muted-foreground">{label}</div>
          <div className="mt-1 text-2xl font-semibold">{value}</div>
          {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
        </div>
        {right}
      </div>
    </Card>
  );
}
