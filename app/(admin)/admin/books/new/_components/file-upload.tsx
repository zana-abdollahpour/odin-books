import Image from "next/image";

import { cn } from "@/utils/tailwind";

interface FileUploadProps {
  label: string;
  accept: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  previewUrl?: string;
  previewAlt?: string;
  selectedFile?: File | null;
  required?: boolean;
  className?: string;
  inputClassName?: string;
}

export function FileUpload({
  label,
  accept,
  onChange,
  previewUrl,
  previewAlt = "Preview",
  selectedFile,
  required = false,
  className,
  inputClassName,
}: FileUploadProps) {
  return (
    <div className={cn("", className)}>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && "*"}
      </label>
      <input
        type="file"
        accept={accept}
        onChange={onChange}
        className={cn(
          "w-full rounded-lg border border-gray-300 px-4 py-2",
          inputClassName,
        )}
      />
      {previewUrl && (
        <Image
          src={previewUrl}
          alt={previewAlt}
          className="mt-2 h-48 w-32 rounded-lg border object-cover"
          unoptimized
          width={128}
          height={192}
        />
      )}
      {selectedFile && !previewUrl && (
        <p className="mt-2 text-sm text-green-600">✓ {selectedFile.name}</p>
      )}
    </div>
  );
}
