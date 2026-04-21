import { cn } from "@/utils/tailwind";

interface OrderNotesProps {
  rejectedReason: string | null;
  notes: string | null;
  className?: string;
}

export function OrderNotes({
  rejectedReason,
  notes,
  className,
}: OrderNotesProps) {
  if (!rejectedReason && !notes) return null;

  return (
    <div
      className={cn(
        "mb-4 rounded-lg border border-blue-200 bg-blue-50 p-4",
        className,
      )}
    >
      {rejectedReason && (
        <div className="mb-2">
          <span className="font-semibold text-red-700">Rejection Reason: </span>
          <span className="text-red-600">{rejectedReason}</span>
        </div>
      )}
      {notes && (
        <div>
          <span className="font-semibold text-blue-800">Notes: </span>
          <span className="text-blue-700">{notes}</span>
        </div>
      )}
    </div>
  );
}
