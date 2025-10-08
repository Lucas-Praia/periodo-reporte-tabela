import { ReportingPeriodsTable } from "@/components/tabela-periodo";

export default function PeriodosPage() {
  return (
    <main className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto max-w-7xl">
        <ReportingPeriodsTable />
      </div>
    </main>
  );
}