interface CategoryBadgeProps {
  name: string | null | undefined;
}

export function CategoryBadge({ name }: CategoryBadgeProps) {
  return (
    <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
      {name || "Uncategorized"}
    </span>
  );
}
