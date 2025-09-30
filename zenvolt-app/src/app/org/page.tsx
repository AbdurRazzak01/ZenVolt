import OrgKpis from "@/components/org/org-kpis";
import OrgRecentAtts from "@/components/org/org-recent-atts";
import EmissionsArea from "@/components/charts/emissions-area";

export default function OrgPage() {
  // simple placeholder chart; wire aggregation later if you want
  const demo = [
    { date: "Mon", savedKg: 12 },
    { date: "Tue", savedKg: 18 },
    { date: "Wed", savedKg: 10 },
    { date: "Thu", savedKg: 24 },
    { date: "Fri", savedKg: 11 },
    { date: "Sat", savedKg: 30 },
    { date: "Sun", savedKg: 15 },
  ];
  return (
    <div className="space-y-6">
      <OrgKpis />
      <div className="p-4 border rounded-xl">
        <div className="text-sm text-muted-foreground mb-2">Saved Emissions (kg)</div>
        <EmissionsArea data={demo} />
      </div>
      <OrgRecentAtts />
    </div>
  );
}
