import { StatCard } from "./stat";

interface StatisticsDashboardProps {
  totalBooks: number;
  publishedBooks: number;
  draftBooks: number;
  audioBooks: number;
}

export function StatisticsDashboard({
  totalBooks,
  publishedBooks,
  draftBooks,
  audioBooks,
}: StatisticsDashboardProps) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-4">
      <StatCard title="Total Books" value={totalBooks} color="gray" />
      <StatCard title="Published" value={publishedBooks} color="green" />
      <StatCard title="Draft" value={draftBooks} color="yellow" />
      <StatCard title="With Audio" value={audioBooks} color="purple" />
    </div>
  );
}
