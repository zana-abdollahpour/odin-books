import { cn } from "@/utils/tailwind";

import { InfoBox } from "./info-box";
import { Checkbox } from "./checkbox";
import type { BookFormData } from "./book-information";

interface PublishingOptionsSectionProps {
  formData: BookFormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export function PublishingOptionsSection({
  formData,
  onChange,
  className,
}: PublishingOptionsSectionProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-4 text-xl font-bold text-gray-900">
        🚀 Publishing Options
      </h2>
      <div className="space-y-4">
        <Checkbox
          id="isFeatured"
          label="Featured Book (Show on homepage)"
          checked={formData.isFeatured}
          onChange={onChange}
        />
        <Checkbox
          id="isPublished"
          label="Publish Book (Make visible to users)"
          checked={formData.isPublished}
          onChange={onChange}
        />
        <InfoBox type="warning">
          💡 Keep unpublished while generating summary and audio
        </InfoBox>
      </div>
    </div>
  );
}
