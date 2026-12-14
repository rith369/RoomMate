import { useEffect, useMemo, useState } from 'react';
import L from 'leaflet';
import {
  ArrowRight,
  Check,
  GitCompareArrows,
  Heart,
  MapPin,
  Maximize2,
  RotateCcw,
  Star,
} from 'lucide-react';
import {
  MapContainer,
  Marker,
  TileLayer,
  ZoomControl,
  useMap,
} from 'react-leaflet';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import type { RoomListing } from '../../types';
import { Badge, Button, Card } from '../ui';

const PHNOM_PENH_CENTER: [number, number] = [11.5645, 104.909];

function createPriceMarkerIcon(
  priceUsd: number,
  isSelected: boolean,
  isFeatured: boolean
): L.DivIcon {
  const bg = isSelected
    ? '#B9E769'
    : isFeatured
      ? '#FFD166'
      : '#FFFFFF';
  const scale = isSelected ? 'transform: scale(1.1);' : '';

  return L.divIcon({
    className: 'roommate-price-pin',
    html: `<div style="display:inline-flex;align-items:center;justify-content:center;padding:4px 10px;border-radius:9999px;background:${bg};color:#202020;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:12px;border:2px solid #242424;box-shadow:2px 2px 0px #242424;white-space:nowrap;cursor:pointer;${scale}">$${priceUsd}</div>`,
    iconSize: [58, 28],
    iconAnchor: [29, 14],
  });
}

function MapViewportSync({
  rooms,
  resetTick,
}: {
  rooms: RoomListing[];
  resetTick: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (rooms.length === 0) {
      map.setView(PHNOM_PENH_CENTER, 12);
      return;
    }
    if (rooms.length === 1) {
      map.setView(rooms[0].coordinates, 15, { animate: true });
      return;
    }
    const bounds = L.latLngBounds(rooms.map((r) => r.coordinates));
    map.fitBounds(bounds, { padding: [44, 44], maxZoom: 14 });
  }, [map, rooms, resetTick]);

  return null;
}

interface RoomMapViewProps {
  rooms: RoomListing[];
  isComparing: (roomId: string) => boolean;
  onToggleCompare: (roomId: string) => void;
}

export function RoomMapView({
  rooms,
  isComparing,
  onToggleCompare,
}: RoomMapViewProps) {
  const { isRoomSaved, toggleSavedRoom } = useAuth();
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(
    rooms[0]?.id ?? null
  );
  const [resetTick, setResetTick] = useState(0);

  const activeRoom = useMemo(() => {
    if (rooms.length === 0) return null;
    return rooms.find((r) => r.id === selectedRoomId) ?? rooms[0];
  }, [rooms, selectedRoomId]);

  if (rooms.length === 0) {
    return (
      <Card variant="clean" padding="lg" className="text-center space-y-2">
        <p className="text-base font-display font-bold text-[#202020]">
          No rooms match your current filters on the map
        </p>
        <p className="text-sm text-[#737373]">
          Try clearing a price or facility filter to view Phnom Penh pins again.
        </p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Interactive OpenStreetMap Canvas */}
      <div className="lg:col-span-8 relative isolate rounded-2xl overflow-hidden border-2 border-[#242424] shadow-[4px_4px_0px_#242424] bg-[#E5E3DA]">
        <div className="h-[440px] sm:h-[540px] w-full">
          <MapContainer
            center={PHNOM_PENH_CENTER}
            zoom={13}
            scrollWheelZoom
            zoomControl={false}
            className="h-full w-full z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <ZoomControl position="topright" />
            <MapViewportSync rooms={rooms} resetTick={resetTick} />

            {rooms.map((room) => {
              const isSelected = activeRoom?.id === room.id;
              return (
                <Marker
                  key={room.id}
                  position={room.coordinates}
                  icon={createPriceMarkerIcon(
                    room.monthlyRentUsd,
                    isSelected,
                    room.isFeatured
                  )}
                  eventHandlers={{
                    click: () => setSelectedRoomId(room.id),
                  }}
                />
              );
            })}
          </MapContainer>
        </div>

        {/* Map Top-Left Legend & Reset Control */}
        <div className="absolute top-3 left-3 z-[400] flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setResetTick((t) => t + 1)}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-[#FFFFFF] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-xs font-bold text-[#202020] hover:bg-[#B9E769] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fit All Pins ({rooms.length})</span>
          </button>

          <span className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-xl bg-[#FFFFFF]/95 border border-[#242424] text-[11px] font-semibold text-[#202020]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#B9E769] border border-[#242424]" />
              Selected
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFD166] border border-[#242424]" />
              Featured
            </span>
          </span>
        </div>
      </div>

      {/* Selected Room Preview Panel */}
      <div className="lg:col-span-4 space-y-3">
        {activeRoom && (
          <Card variant="featured" padding="none" className="overflow-hidden">
            <div className="relative aspect-[4/3] w-full bg-[#E5E3DA]">
              <Link to={`/find-room/${activeRoom.id}`} className="block w-full h-full">
                <img
                  src={activeRoom.imageUrl}
                  alt={activeRoom.title}
                  className="w-full h-full object-cover"
                />
              </Link>
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <Badge variant="lime" brutal>
                  {activeRoom.availabilityStatus}
                </Badge>
              </div>
              <button
                type="button"
                onClick={() => toggleSavedRoom(activeRoom)}
                aria-pressed={isRoomSaved(activeRoom.id)}
                aria-label="Toggle favorite room"
                className={`absolute top-3 right-3 h-9 w-9 rounded-full border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center cursor-pointer ${
                  isRoomSaved(activeRoom.id)
                    ? 'bg-[#FFD166]'
                    : 'bg-[#FFFFFF] hover:bg-[#FFD166]'
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${
                    isRoomSaved(activeRoom.id) ? 'fill-[#202020]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-xl bg-[#FFFFFF] border-2 border-[#242424] shadow-[2px_2px_0px_#242424]">
                <span className="text-base font-display font-bold text-[#202020]">
                  ${activeRoom.monthlyRentUsd}
                </span>
                <span className="text-xs text-[#737373]"> / mo</span>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <Badge variant="neutral">{activeRoom.roomType}</Badge>
                <span className="inline-flex items-center gap-1 font-bold text-[#202020]">
                  <Star
                    className="h-3.5 w-3.5 fill-[#FFD166] text-[#242424]"
                    aria-hidden="true"
                  />
                  {activeRoom.averageRating.toFixed(1)} ({activeRoom.reviewCount})
                </span>
              </div>

              <div>
                <Link
                  to={`/find-room/${activeRoom.id}`}
                  className="text-base font-display font-bold text-[#202020] hover:underline decoration-2 decoration-[#B9E769] underline-offset-4"
                >
                  {activeRoom.title}
                </Link>
                <p className="text-xs text-[#737373] mt-1 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#202020]" aria-hidden="true" />
                  <span>
                    {activeRoom.street}, {activeRoom.district}
                  </span>
                </p>
              </div>

              <p className="text-xs text-[#737373] leading-relaxed">
                {activeRoom.shortDescription}
              </p>

              <div className="flex flex-wrap gap-2 text-[11px] font-medium text-[#202020]">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F8F7F2] border border-[#E5E3DA]">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  {activeRoom.sizeSqm} m&sup2;
                </span>
                <span className="px-2 py-1 rounded-lg bg-[#F8F7F2] border border-[#E5E3DA]">
                  {activeRoom.furnishing}
                </span>
                <span className="px-2 py-1 rounded-lg bg-[#F8F7F2] border border-[#E5E3DA]">
                  {activeRoom.campusProximity}
                </span>
              </div>

              <div className="pt-2 border-t border-[#E5E3DA] flex items-center gap-2">
                <Button
                  variant={isComparing(activeRoom.id) ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={() => onToggleCompare(activeRoom.id)}
                >
                  {isComparing(activeRoom.id) ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Comparing
                    </>
                  ) : (
                    <>
                      <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                      Compare
                    </>
                  )}
                </Button>

                <Link
                  to={`/find-room/${activeRoom.id}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3.5 text-sm font-semibold rounded-xl bg-[#B9E769] text-[#202020] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] hover:-translate-y-0.5 transition-all"
                >
                  <span>Open Room Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Card>
        )}

        {/* Quick Marker Switcher Strip */}
        <Card variant="clean" padding="sm">
          <p className="text-xs font-bold text-[#737373] mb-2">
            Tap a pin on the map or select below:
          </p>
          <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
            {rooms.map((room) => {
              const selected = activeRoom?.id === room.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setSelectedRoomId(room.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    selected
                      ? 'bg-[#B9E769]/35 border border-[#242424] font-bold text-[#202020]'
                      : 'bg-[#F8F7F2] border border-transparent hover:border-[#242424]/40 text-[#202020]'
                  }`}
                >
                  <span className="truncate">{room.title}</span>
                  <span className="font-bold shrink-0">${room.monthlyRentUsd}</span>
                </button>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
