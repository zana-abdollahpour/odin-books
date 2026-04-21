import Image from "next/image";

interface CoverImageProps {
  coverImageUrl: string | null;
  title: string;
}

export function CoverImage({ coverImageUrl, title }: CoverImageProps) {
  if (coverImageUrl) {
    return (
      <Image
        src={coverImageUrl}
        alt={title}
        className="h-16 w-12 rounded object-cover"
        unoptimized
        width={48}
        height={64}
      />
    );
  }

  return (
    <div className="flex h-16 w-12 items-center justify-center rounded bg-gray-200">
      <span className="text-2xl">📖</span>
    </div>
  );
}
