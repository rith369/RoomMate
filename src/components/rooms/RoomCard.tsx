import {
  ArrowRight,
  Check,
  GitCompareArrows,
  Heart,
  MapPin,
  Maximize2,
  Star,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getFacilityLabel } from '../../data/questionnaireOptions';
import { useAuth } from '../../hooks/useAuth';
import type { RoomListing } from '../../types';
import { Badge, Button, Card } from '../ui';

interface RoomCardProps {
  room: RoomListing;
  matchScore?: number;
  matchReason?: string;
  isComparing: boolean;
  onToggleCompare: (roomId: string) => void;
  priorityImage?: boolean;
}

export function RoomCard({
  room,
  matchScore,
  matchReason,
  isComparing,
  onToggleCompare,
  priorityImage = false,
}: RoomCardProps) {
  const { isRoomSaved, toggleSavedRoom } = useAuth();
  const saved = isRoomSaved(room.id);

  const availabilityVariant =
    room.availabilityStatus === 'Available Now'
      ? 'lime'
      : room.availabilityStatus === 'Last Spot Left'
        ? 'highlight'
        : 'blue';

  return (
    <Card
      variant={isComparing ? 'featured' : 'clean'}
      padding="none"
      className={`overflow-hidden flex flex-col transition-all duration-150 ${
        isComparing
          ? 'ring-2 ring-[#A8C7FA] ring-offset-2 ring-offset-[#F8F7F2]'
          : 'hover:border-[#242424] hover:shadow-[4px_4px_0px_#242424]'
      }`}
    >
      {/* Property Photograph Header */}
      <div className="relative aspect-[4/3] w-full bg-[#E5E3DA] overflow-hidden">
        <Link
          to={`/find-room/${room.id}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#242424]"
        >
          <img
            src={room.imageUrl}
            alt={`${room.title} in ${room.district}, Phnom Penh`}
            fetchPriority={priorityImage ? 'high' : undefined}
            loading={priorityImage ? undefined : 'lazy'}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        </Link>

        {/* Top-left Status & Match Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          <Badge variant={availabilityVariant} brutal>
            {room.availabilityStatus}
          </Badge>
          {room.isFeatured && (
            <Badge variant="highlight" brutal>
              Featured
            </Badge>
          )}
          {typeof matchScore === 'number' && (
            <Badge variant="blue" brutal>
              {matchScore}% Match
            </Badge>
          )}
        </div>

        {/* Top-right Favorite Heart Button */}
        <button
          type="button"
          onClick={() => toggleSavedRoom(room)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${room.title} from saved rooms`
              : `Save ${room.title} to favorites`
          }
          className={`absolute top-3 right-3 h-9 w-9 rounded-full border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] ${
            saved
              ? 'bg-[#FFD166] text-[#202020]'
              : 'bg-[#FFFFFF]/95 text-[#202020] hover:bg-[#FFD166]'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${saved ? 'fill-[#202020]' : ''}`}
            aria-hidden="true"
          />
        </button>

        {/* Bottom-left Price Tag */}
        <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] pointer-events-none">
          <span className="text-base font-display font-bold text-[#202020]">
            ${room.monthlyRentUsd}
          </span>
          <span className="text-xs font-medium text-[#737373]"> / mo</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#202020] px-2 py-0.5 rounded-md bg-[#F8F7F2] border border-[#E5E3DA]">
              {room.roomType}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#202020]">
              <Star
                className="h-3.5 w-3.5 fill-[#FFD166] text-[#242424]"
                aria-hidden="true"
              />
              <span>{room.averageRating.toFixed(1)}</span>
              <span className="text-[#737373] font-normal">
                ({room.reviewCount})
              </span>
            </span>
          </div>

          <Link
            to={`/find-room/${room.id}`}
            className="block pt-1 group focus-visible:outline-2 focus-visible:outline-[#242424] rounded"
          >
            <h3 className="text-base font-display font-bold text-[#202020] leading-snug group-hover:underline decoration-2 decoration-[#B9E769] underline-offset-4">
              {room.title}
            </h3>
          </Link>

          <p className="text-xs text-[#737373] flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#202020]" aria-hidden="true" />
            <span className="truncate">
              {room.district} &middot; {room.campusProximity}
            </span>
          </p>
        </div>

        <p className="text-xs text-[#737373] leading-relaxed line-clamp-2">
          {room.shortDescription}
        </p>

        {matchReason && (
          <p className="text-[11px] font-semibold text-[#202020] px-2.5 py-1 rounded-lg bg-[#B9E769]/30 border border-[#242424]/25">
            Recommended: {matchReason}
          </p>
        )}

        {/* Quick Specs + Top Facilities */}
        <div className="mt-auto pt-2 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#F8F7F2] border border-[#E5E3DA] text-[#202020]">
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            {room.sizeSqm} m&sup2;
          </span>
          {room.facilities.slice(0, 3).map((fac) => (
            <span
              key={fac}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#F8F7F2] border border-[#E5E3DA] text-[#737373]"
            >
              {getFacilityLabel(fac)}
            </span>
          ))}
        </div>

        {/* Footer Actions: Compare + View Details */}
        <div className="pt-3 border-t border-[#E5E3DA] flex items-center gap-2">
          <Button
            type="button"
            variant={isComparing ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => onToggleCompare(room.id)}
            aria-pressed={isComparing}
            className="shrink-0"
          >
            {isComparing ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Comparing</span>
              </>
            ) : (
              <>
                <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compare</span>
              </>
            )}
          </Button>

          <Link
            to={`/find-room/${room.id}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3.5 text-sm font-semibold rounded-xl bg-[#B9E769] text-[#202020] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#242424] active:translate-x-[1px] active:translate-y-[1px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
