import { AlertCircle, GitCompareArrows, Trash2, X } from 'lucide-react';
import { MAX_COMPARE_ROOMS } from '../../hooks/useRoomComparison';
import type { RoomListing } from '../../types';
import { Badge, Button } from '../ui';

interface CompareTrayBarProps {
  rooms: RoomListing[];
  notice: string | null;
  onRemove: (roomId: string) => void;
  onClearAll: () => void;
  onOpenCompare: () => void;
}

export function CompareTrayBar({
  rooms,
  notice,
  onRemove,
  onClearAll,
  onOpenCompare,
}: CompareTrayBarProps) {
  if (rooms.length === 0 && !notice) return null;

  return (
    <div className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] lg:bottom-4 inset-x-3 sm:inset-x-6 z-[1040] pointer-events-none">
      <div className="max-w-5xl mx-auto space-y-2 pointer-events-auto">
        {notice && (
          <div
            role="alert"
            className="mx-auto max-w-md px-3.5 py-2 rounded-xl bg-[#FFD166] border-2 border-[#242424] shadow-[3px_3px_0px_#242424] text-xs font-bold text-[#202020] flex items-center gap-2"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{notice}</span>
          </div>
        )}

        {rooms.length > 0 && (
          <div className="p-3 sm:px-4 sm:py-3 rounded-2xl bg-[#FFFFFF] border-2 border-[#242424] shadow-[4px_4px_0px_#242424] flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Selected Rooms Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="blue" brutal>
                <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                {rooms.length}/{MAX_COMPARE_ROOMS} Selected
              </Badge>

              {rooms.map((room) => (
                <div
                  key={room.id}
                  className="inline-flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-xl bg-[#F8F7F2] border border-[#242424]"
                >
                  <img
                    src={room.imageUrl}
                    alt={room.title}
                    className="h-7 w-7 rounded-lg object-cover border border-[#242424]/40 shrink-0"
                  />
                  <div className="min-w-0 max-w-[140px]">
                    <p className="text-[11px] font-bold text-[#202020] truncate">
                      {room.title}
                    </p>
                    <p className="text-[10px] font-semibold text-[#737373]">
                      ${room.monthlyRentUsd}/mo
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(room.id)}
                    aria-label={`Remove ${room.title} from comparison`}
                    className="h-5 w-5 rounded-full hover:bg-[#FFD166] flex items-center justify-center cursor-pointer"
                  >
                    <X className="h-3 w-3 text-[#202020]" aria-hidden="true" />
                  </button>
                </div>
              ))}

              {rooms.length < 2 && (
                <span className="text-xs text-[#737373] font-medium">
                  Tap &ldquo;Compare&rdquo; on 1&ndash;2 more rooms to compare side by side.
                </span>
              )}
            </div>

            {/* Tray Actions */}
            <div className="flex items-center gap-2 shrink-0 justify-end">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClearAll}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear All</span>
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={onOpenCompare}
              >
                <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Compare Selected ({rooms.length})
                </span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
