import { cn } from "@/utils/tailwind";

interface QuickAction {
  href: string;
  icon: string;
  label: string;
}

const quickActions: QuickAction[] = [
  { href: "/admin/books/new", icon: "➕", label: "Add New Book" },
  { href: "/admin/books", icon: "📖", label: "Manage Books" },
  { href: "/admin/users", icon: "👤", label: "Manage Users" },
];

interface QuickActionsProps {
  className?: string;
}

export function QuickActions({ className }: QuickActionsProps) {
  return (
    <div
      className={cn(
        "mt-8 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 p-8 text-white",
        className,
      )}
    >
      <h2 className="mb-4 text-2xl font-bold">Quick Actions</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {quickActions.map((action) => (
          <a
            key={action.label}
            href={action.href}
            className="flex items-center space-x-3 rounded-lg bg-white/10 p-4 backdrop-blur-sm transition-all hover:bg-white/20"
          >
            <span className="text-2xl">{action.icon}</span>
            <span className="font-semibold">{action.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
