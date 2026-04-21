import { cn } from "@/utils/tailwind";

interface FaqItemProps {
  question: string;
  answer: string;
  className?: string;
}

export function FaqItem({ question, answer, className }: FaqItemProps) {
  return (
    <div className={cn("", className)}>
      <h3 className="mb-2 text-lg font-bold text-gray-900">{question}</h3>
      <p className="text-gray-600">{answer}</p>
    </div>
  );
}
