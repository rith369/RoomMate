import { Sparkles } from 'lucide-react';
import type { CompatibilityMatchLabel } from '../../types';

interface CompatibilityBadgeProps {
  score: number;
  label: CompatibilityMatchLabel;
  compact?: boolean;
}

const STYLE_MAP: Record<CompatibilityMatchLabel, string> = {
  'Excellent Match': 'bg-[#B9E769] text-[#202020]',
  'Great Match': 'bg-[#A8C7FA] text-[#202020]',
  'Good Match': 'bg-[#FFD166] text-[#202020]',
  'Low Compatibility': 'bg-[#F8F7F2] text-[#737373]',
};

export function CompatibilityBadge({
  score,
  label,
  compact = false,
}: CompatibilityBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#242424] shadow-[2px_2px_0px_#242424] font-bold leading-none ${
        compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
      } ${STYLE_MAP[label]}`}
    >
      <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>
        {score}% &middot; {label}
      </span>
    </span>
  );
}
