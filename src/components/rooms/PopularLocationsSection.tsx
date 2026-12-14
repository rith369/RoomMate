import { MapPin } from 'lucide-react';
import { POPULAR_LOCATIONS, ROOMS_DATA } from '../../data/rooms';
import type { PhnomPenhAreaGroup } from '../../types';
import { Badge } from '../ui';

interface PopularLocationsSectionProps {
  selectedArea: PhnomPenhAreaGroup | 'All';
  onSelectArea: (area: PhnomPenhAreaGroup | 'All') => void;
}

export function PopularLocationsSection({
  selectedArea,
  onSelectArea,
}: PopularLocationsSectionProps) {
  return (
    <section aria-labelledby="popular-locations-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2
            id="popular-locations-heading"
            className="text-xl font-display font-bold text-[#202020]"
          >
            Popular Locations in Phnom Penh
          </h2>
          <p className="text-sm text-[#737373]">
            Tap any district to filter rooms near major Cambodian universities and workplaces.
          </p>
        </div>
        {selectedArea !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectArea('All')}
            className="text-xs font-bold text-[#202020] underline underline-offset-4 cursor-pointer"
          >
            Show all districts
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {POPULAR_LOCATIONS.map((loc) => {
          const districtRooms = ROOMS_DATA.filter(
            (room) => room.areaGroup === loc.areaGroup
          );
          const minPrice = districtRooms.length
            ? Math.min(...districtRooms.map((r) => r.monthlyRentUsd))
            : 120;
          const isSelected = selectedArea === loc.areaGroup;

          return (
            <button
              key={loc.areaGroup}
              type="button"
              onClick={() =>
                onSelectArea(isSelected ? 'All' : loc.areaGroup)
              }
              aria-pressed={isSelected}
              className={`text-left p-4 rounded-2xl transition-all cursor-pointer flex items-start justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] ${
                isSelected
                  ? 'bg-[#B9E769]/35 border-2 border-[#242424] shadow-[3px_3px_0px_#242424]'
                  : 'bg-[#FFFFFF] border border-[#E5E3DA] hover:border-[#242424] hover:shadow-[2px_2px_0px_#242424]'
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      isSelected
                        ? 'bg-[#B9E769] border-[#242424]'
                        : 'bg-[#F8F7F2] border-[#E5E3DA]'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#202020]" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-display font-bold text-[#202020] truncate">
                    {loc.label}
                  </h3>
                </div>
                <p className="text-xs text-[#737373]">{loc.tagline}</p>
                <p className="text-[11px] font-semibold text-[#202020] pt-0.5">
                  {loc.landmarkHint}
                </p>
              </div>

              <div className="text-right shrink-0 space-y-1">
                <Badge variant={isSelected ? 'highlight' : 'neutral'}>
                  {districtRooms.length} rooms
                </Badge>
                <p className="text-xs font-bold text-[#202020]">
                  From ${minPrice}/mo
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
