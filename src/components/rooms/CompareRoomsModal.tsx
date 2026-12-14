import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getFacilityLabel } from '../../data/questionnaireOptions';
import type { RoomListing } from '../../types';
import { Badge, Button, ModalDialog } from '../ui';

interface CompareRoomsModalProps {
  isOpen: boolean;
  rooms: RoomListing[];
  onClose: () => void;
  onRemoveRoom: (roomId: string) => void;
  onClearAll: () => void;
  onBookRoom: (room: RoomListing) => void;
}

export function CompareRoomsModal({
  isOpen,
  rooms,
  onClose,
  onRemoveRoom,
  onClearAll,
  onBookRoom,
}: CompareRoomsModalProps) {
  const [differencesOnly, setDifferencesOnly] = useState(false);

  const lowestRent = useMemo(
    () => (rooms.length ? Math.min(...rooms.map((r) => r.monthlyRentUsd)) : 0),
    [rooms]
  );
  const largestSize = useMemo(
    () => (rooms.length ? Math.max(...rooms.map((r) => r.sizeSqm)) : 0),
    [rooms]
  );
  const highestRating = useMemo(
    () => (rooms.length ? Math.max(...rooms.map((r) => r.averageRating)) : 0),
    [rooms]
  );

  const hasDifference = (values: Array<string | number>) => {
    if (values.length <= 1) return false;
    return new Set(values.map(String)).size > 1;
  };

  const rentDiffers = hasDifference(rooms.map((r) => r.monthlyRentUsd));
  const roomTypeDiffers = hasDifference(rooms.map((r) => r.roomType));
  const locationDiffers = hasDifference(rooms.map((r) => r.district));
  const depositDiffers = hasDifference(rooms.map((r) => r.depositUsd));
  const electricityDiffers = hasDifference(rooms.map((r) => r.electricityRate));
  const waterWifiDiffers = hasDifference(rooms.map((r) => r.waterWifiTerms));
  const sizeDiffers = hasDifference(rooms.map((r) => r.sizeSqm));
  const furnishingDiffers = hasDifference(rooms.map((r) => r.furnishing));
  const facilitiesDiffers = hasDifference(
    rooms.map((r) => [...r.facilities].sort().join(','))
  );
  const ratingDiffers = hasDifference(rooms.map((r) => r.averageRating));
  const availabilityDiffers = hasDifference(
    rooms.map((r) => r.availabilityStatus)
  );

  const showRow = (differs: boolean) => !differencesOnly || differs || rooms.length <= 1;

  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Compare Selected Rooms"
      subtitle={`Side-by-side comparison across ${rooms.length} Phnom Penh accommodation${rooms.length === 1 ? '' : 's'}.`}
      maxWidthClass="max-w-5xl"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClearAll}>
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Clear All
          </Button>
          <Button variant="primary" size="sm" onClick={onClose}>
            Done Comparing
          </Button>
        </>
      }
    >
      {rooms.length === 0 ? (
        <div className="py-10 text-center space-y-3">
          <p className="text-base font-display font-bold text-[#202020]">
            No rooms selected for comparison
          </p>
          <p className="text-sm text-[#737373]">
            Tap &ldquo;Compare&rdquo; on up to 3 listings to compare monthly rent,
            location, facilities, room size, and ratings side by side.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Controls Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="compare-diff-toggle"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#202020] cursor-pointer select-none"
            >
              <input
                id="compare-diff-toggle"
                type="checkbox"
                checked={differencesOnly}
                onChange={(e) => setDifferencesOnly(e.target.checked)}
                className="h-4 w-4 rounded border-[1.5px] border-[#242424] accent-[#B9E769] cursor-pointer"
              />
              <span>Highlight differences only</span>
            </label>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Badge variant="lime">Lowest Rent / Best Value</Badge>
              <Badge variant="highlight">Difference Highlighted</Badge>
            </div>
          </div>

          {/* Responsive Comparison Table */}
          <div
            tabIndex={0}
            role="region"
            aria-label="Room comparison table"
            className="overflow-auto max-h-[58dvh] rounded-2xl border-2 border-[#242424] bg-[#FFFFFF]"
          >
            <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-xs sm:text-sm">
              <thead className="sticky top-0 z-20 bg-[#A8C7FA]/35 backdrop-blur-sm">
                <tr>
                  <th
                    scope="col"
                    className="sticky left-0 z-30 w-40 bg-[#F8F7F2] px-4 py-3.5 font-display font-bold text-[#202020] border-b-2 border-r border-[#242424]"
                  >
                    Feature
                  </th>
                  {rooms.map((room) => (
                    <th
                      key={room.id}
                      scope="col"
                      className="min-w-[200px] px-4 py-3.5 align-top bg-[#F8F7F2] border-b-2 border-[#242424]"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <img
                            src={room.imageUrl}
                            alt={room.title}
                            className="h-14 w-20 rounded-xl object-cover border border-[#242424]"
                          />
                          <button
                            type="button"
                            onClick={() => onRemoveRoom(room.id)}
                            aria-label={`Remove ${room.title}`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FFFFFF] border border-[#242424] text-[11px] font-semibold text-[#202020] hover:bg-[#FFD166] cursor-pointer"
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                        <Link
                          to={`/find-room/${room.id}`}
                          onClick={onClose}
                          className="block font-display font-bold text-sm text-[#202020] hover:underline decoration-2 decoration-[#B9E769] underline-offset-4 leading-snug"
                        >
                          {room.title}
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {/* Monthly Price */}
                {showRow(rentDiffers) && (
                  <tr className={rentDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Monthly Price
                    </th>
                    {rooms.map((room) => {
                      const isBest =
                        rooms.length > 1 && room.monthlyRentUsd === lowestRent;
                      return (
                        <td
                          key={room.id}
                          className="px-4 py-3 border-b border-[#E5E3DA] align-top"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-display font-bold text-[#202020]">
                              ${room.monthlyRentUsd}/mo
                            </span>
                            {isBest && (
                              <Badge variant="lime" brutal>
                                Lowest
                              </Badge>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                )}

                {/* Location */}
                {showRow(locationDiffers) && (
                  <tr className={locationDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Location
                    </th>
                    {rooms.map((room) => (
                      <td
                        key={room.id}
                        className="px-4 py-3 border-b border-[#E5E3DA] align-top"
                      >
                        <p className="font-semibold text-[#202020]">
                          {room.district}
                        </p>
                        <p className="text-xs text-[#737373] mt-0.5">
                          {room.campusProximity}
                        </p>
                      </td>
                    ))}
                  </tr>
                )}

                {/* Room Type */}
                {showRow(roomTypeDiffers) && (
                  <tr className={roomTypeDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Room Type
                    </th>
                    {rooms.map((room) => (
                      <td
                        key={room.id}
                        className="px-4 py-3 border-b border-[#E5E3DA] align-top"
                      >
                        <p className="font-semibold text-[#202020]">
                          {room.roomType}
                        </p>
                        <p className="text-xs text-[#737373] mt-0.5">
                          {room.bedSetup}
                        </p>
                      </td>
                    ))}
                  </tr>
                )}

                {/* Room Size */}
                {showRow(sizeDiffers) && (
                  <tr className={sizeDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Room Size
                    </th>
                    {rooms.map((room) => {
                      const isLargest =
                        rooms.length > 1 && room.sizeSqm === largestSize;
                      return (
                        <td
                          key={room.id}
                          className="px-4 py-3 border-b border-[#E5E3DA] align-top"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-[#202020]">
                              {room.sizeSqm} m&sup2;
                            </span>
                            {isLargest && (
                              <Badge variant="blue">Largest</Badge>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                )}

                {/* Furnishing */}
                {showRow(furnishingDiffers) && (
                  <tr className={furnishingDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Furnishing
                    </th>
                    {rooms.map((room) => (
                      <td
                        key={room.id}
                        className="px-4 py-3 border-b border-[#E5E3DA] align-top font-medium text-[#202020]"
                      >
                        {room.furnishing}
                      </td>
                    ))}
                  </tr>
                )}

                {/* Deposit */}
                {showRow(depositDiffers) && (
                  <tr className={depositDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Deposit
                    </th>
                    {rooms.map((room) => (
                      <td
                        key={room.id}
                        className="px-4 py-3 border-b border-[#E5E3DA] align-top text-xs sm:text-sm text-[#202020]"
                      >
                        <span className="font-semibold">${room.depositUsd}</span>{' '}
                        <span className="text-[#737373]">
                          ({room.depositTerms})
                        </span>
                      </td>
                    ))}
                  </tr>
                )}

                {/* Electricity */}
                {showRow(electricityDiffers) && (
                  <tr className={electricityDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Electricity
                    </th>
                    {rooms.map((room) => (
                      <td
                        key={room.id}
                        className="px-4 py-3 border-b border-[#E5E3DA] align-top text-xs sm:text-sm text-[#202020]"
                      >
                        {room.electricityRate}
                      </td>
                    ))}
                  </tr>
                )}

                {/* Water & Wi-Fi */}
                {showRow(waterWifiDiffers) && (
                  <tr className={waterWifiDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Water &amp; Wi-Fi
                    </th>
                    {rooms.map((room) => (
                      <td
                        key={room.id}
                        className="px-4 py-3 border-b border-[#E5E3DA] align-top text-xs text-[#737373]"
                      >
                        {room.waterWifiTerms}
                      </td>
                    ))}
                  </tr>
                )}

                {/* Facilities */}
                {showRow(facilitiesDiffers) && (
                  <tr className={facilitiesDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Facilities
                    </th>
                    {rooms.map((room) => (
                      <td
                        key={room.id}
                        className="px-4 py-3 border-b border-[#E5E3DA] align-top"
                      >
                        <div className="flex flex-wrap gap-1">
                          {room.facilities.map((fac) => (
                            <span
                              key={fac}
                              className="text-[11px] px-2 py-0.5 rounded-md bg-[#F8F7F2] border border-[#E5E3DA] text-[#202020]"
                            >
                              {getFacilityLabel(fac)}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                )}

                {/* Rating */}
                {showRow(ratingDiffers) && (
                  <tr className={ratingDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Rating (Demo)
                    </th>
                    {rooms.map((room) => {
                      const isTop =
                        rooms.length > 1 && room.averageRating === highestRating;
                      return (
                        <td
                          key={room.id}
                          className="px-4 py-3 border-b border-[#E5E3DA] align-top"
                        >
                          <div className="flex items-center gap-1.5">
                            <Star
                              className="h-4 w-4 fill-[#FFD166] text-[#242424]"
                              aria-hidden="true"
                            />
                            <span className="font-bold text-[#202020]">
                              {room.averageRating.toFixed(1)}
                            </span>
                            <span className="text-xs text-[#737373]">
                              ({room.reviewCount})
                            </span>
                            {isTop && (
                              <Badge variant="highlight">Top Rated</Badge>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                )}

                {/* Availability */}
                {showRow(availabilityDiffers) && (
                  <tr className={availabilityDiffers ? 'bg-[#FFD166]/10' : ''}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3 font-semibold text-[#202020] border-b border-r border-[#E5E3DA]"
                    >
                      Availability
                    </th>
                    {rooms.map((room) => (
                      <td
                        key={room.id}
                        className="px-4 py-3 border-b border-[#E5E3DA] align-top"
                      >
                        <Badge
                          variant={
                            room.availabilityStatus === 'Available Now'
                              ? 'lime'
                              : 'highlight'
                          }
                        >
                          {room.availabilityStatus}
                        </Badge>
                        <p className="text-[11px] text-[#737373] mt-1">
                          From {room.availableFrom}
                        </p>
                      </td>
                    ))}
                  </tr>
                )}

                {/* Action Row */}
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-[#F8F7F2] px-4 py-3.5 font-semibold text-[#202020] border-r border-[#E5E3DA]"
                  >
                    Action
                  </th>
                  {rooms.map((room) => (
                    <td
                      key={room.id}
                      className="px-4 py-3.5 bg-[#F8F7F2] align-top"
                    >
                      <div className="flex flex-wrap gap-2">
                        <Link
                          to={`/find-room/${room.id}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-1 h-8 px-3 rounded-xl text-xs font-semibold bg-[#FFFFFF] border border-[#242424] text-[#202020] hover:bg-[#A8C7FA]/40 transition-colors"
                        >
                          <span>Details</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onBookRoom(room);
                          }}
                          className="inline-flex items-center gap-1 h-8 px-3 rounded-xl text-xs font-bold bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-[#202020] hover:-translate-y-0.5 transition-all cursor-pointer"
                        >
                          <CalendarCheck2 className="h-3 w-3" aria-hidden="true" />
                          <span>Book Now</span>
                        </button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}
