import DashboardSummary from "./components/summary";
import DashboardFilter from "./components/filter";
import { useDashboard } from "./dashboard.hooks";

export default function Dashboard() {
  const { setFilters, contactData, contactIsLoading } = useDashboard();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 lg:gap-4 lg:flex-nowrap">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <DashboardFilter onChange={setFilters} />
      </div>
      <DashboardSummary data={contactData} isLoading={contactIsLoading} />
    </div>
  );
}
