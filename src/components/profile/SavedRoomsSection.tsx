import { Eye, Heart, MapPin, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ROOMS_DATA, getRoomById } from '../../data/rooms';
import { useAuth } from '../../hooks/useAuth';
import { Badge, Button, Card } from '../ui';

export function SavedRoomsSection() {
  const { currentUser, removeSavedRoomById } = useAuth();
  const navigate = useNavigate();
  const savedRooms = currentUser.savedRooms;

  return (
    <Card
      id="saved-rooms-section"
      variant="clean"
      padding="lg"
      className="space-y-5 scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E3DA]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Heart className="h-5 w-5 text-[#202020]" aria-hidden="true" />
            <h2 className="text-xl font-display font-bold text-[#202020]">
              Saved Rooms ({savedRooms.length})
            </h2>
            <Badge variant="highlight" brutal>
              Synced Favorites
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#737373]">
            Favorites saved from Find a Room stay synchronized across your account.
          </p>
        </div>

        <Link to="/find-room">
          <Button type="button" variant="outline" size="sm">
            Browse All Rooms
          </Button>
        </Link>
      </div>

      {savedRooms.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#F8F7F2] border border-[#E5E3DA] text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-[#FFD166] border-2 border-[#242424] shadow-[3px_3px_0px_#242424] flex items-center justify-center mb-3">
            <Heart className="h-6 w-6 text-[#202020]" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-display font-bold text-[#202020]">
            No saved rooms yet
          </h3>
          <p className="text-xs sm:text-sm text-[#737373] mt-1 max-w-md">
            Tap the heart icon on any studio, private bedroom, or co-living flat in Find a Room to save it here.
          </p>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => navigate('/find-room')}
            className="mt-4"
          >
            Find a Room
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedRooms.map((saved) => {
            const fullRoom = getRoomById(saved.id) ?? ROOMS_DATA[0];
            return (
              <div
                key={saved.id}
                className="rounded-2xl bg-[#F8F7F2] border-2 border-[#242424]/15 overflow-hidden flex flex-col justify-between transition-all hover:border-[#242424] hover:shadow-[3px_3px_0px_#242424]"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#E5E3DA] overflow-hidden">
                    <img
                      src={fullRoom.imageUrl}
                      alt={saved.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <Badge variant="lime" brutal>
                        ${saved.monthlyRentUsd}/mo
                      </Badge>
                    </div>
                    <div className="absolute top-2.5 right-2.5">
                      <Badge variant="neutral">{saved.roomType}</Badge>
                    </div>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <h3 className="text-base font-display font-bold text-[#202020] leading-snug line-clamp-2">
                      {saved.title}
                    </h3>
                    <p className="text-xs text-[#737373] flex items-start gap-1.5">
                      <MapPin
                        className="h-3.5 w-3.5 text-[#202020] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        {saved.street}, {saved.district}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 border-t border-[#E5E3DA] flex flex-wrap items-center gap-2">
                  <Link to={`/find-room/${saved.id}`} className="flex-1">
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      fullWidth
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Details</span>
                    </Button>
                  </Link>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeSavedRoomById(saved.id)}
                    aria-label={`Remove ${saved.title} from Saved Rooms`}
                    className="text-red-800 border-red-800/35 hover:bg-red-50 hover:border-red-800"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
