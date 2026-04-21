interface AudioIndicatorProps {
  isGenerated: boolean;
}

export function AudioIndicator({ isGenerated }: AudioIndicatorProps) {
  return isGenerated ? (
    <span className="font-medium text-green-600">✓ Yes</span>
  ) : (
    <span className="text-gray-400">✗ No</span>
  );
}
