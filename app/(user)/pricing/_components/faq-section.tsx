import { cn } from "@/utils/tailwind";

import { FaqItem } from "./faq-item";

interface FaqSectionProps {
  className?: string;
}

const faqs = [
  {
    question: "How does the payment process work?",
    answer:
      "We currently accept bank transfer payments. After selecting a plan, you'll upload your payment proof, and our team will activate your subscription within 24 hours of verification.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes! Monthly and Yearly subscriptions can be cancelled anytime. Lifetime plans are one-time purchases with no recurring charges.",
  },
  {
    question: "What's included in all plans?",
    answer:
      "All paid plans include full access to 10,000+ book summaries, complete audio summaries, PDF downloads, and the ability to add books to favorites.",
  },
  {
    question: "How long does activation take?",
    answer:
      "Once you submit your payment proof, our team typically reviews and activates subscriptions within 24 hours during business days.",
  },
];

export function FaqSection({ className }: FaqSectionProps) {
  return (
    <div className={cn("mb-12 rounded-2xl bg-white p-12 shadow-xl", className)}>
      <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">
        Frequently Asked Questions
      </h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {faqs.map((faq, index) => (
          <FaqItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
}
