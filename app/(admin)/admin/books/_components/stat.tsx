interface StatCardProps {
  title: string;
  value: number;
  color: "gray" | "green" | "yellow" | "purple";
}

export function StatCard({ title, value, color }: StatCardProps) {
  const colorClasses = {
    gray: "text-gray-900",
    green: "text-green-600",
    yellow: "text-yellow-600",
    purple: "text-purple-600",
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <p className="text-sm text-gray-600">{title}</p>
      <p className={`mt-1 text-2xl font-bold ${colorClasses[color]}`}>
        {value}
      </p>
    </div>
  );
}

interface StatusBadgeProps {
  isPublished: boolean;
}

export function StatusBadge({ isPublished }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
        isPublished
          ? "bg-green-100 text-green-700"
          : "bg-yellow-100 text-yellow-700"
      }`}
    >
      {isPublished ? "PUBLISHED" : "DRAFT"}
    </span>
  );
}
