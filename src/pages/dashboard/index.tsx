import DashboardSummary from "./components/summary";
import DashboardFilter from "./components/filter";
import { useDashboard } from "./dashboard.hooks";

export default function Dashboard() {
  const {
    filters,
    setFilters,
    contactData,
    contactIsLoading,
    markets,
    marketsLoading,
  } = useDashboard();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <DashboardFilter onChange={setFilters} />
      </div>
      <DashboardSummary data={contactData} loading={contactIsLoading} />
    </div>
  );
}
