import { useState } from 'react';
import {
  ArrowLeft,
  CalendarCheck2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  Heart,
  Info,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { QuestionnaireIcon } from '../components/questionnaire/QuestionnaireIcons';
import { BookingRequestModal } from '../components/rooms/BookingRequestModal';
import { CompareRoomsModal } from '../components/rooms/CompareRoomsModal';
import { CompareTrayBar } from '../components/rooms/CompareTrayBar';
import { Avatar, Badge, Button, Card } from '../components/ui';
import {
  FACILITY_OPTIONS,
  getFacilityLabel,
} from '../data/questionnaireOptions';
import { getRoomById, scoreRoomForQuestionnaire } from '../data/rooms';
import { useAuth } from '../hooks/useAuth';
import { useRoomComparison } from '../hooks/useRoomComparison';
import type { RoomListing } from '../types';

export function RoomDetailsPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const { currentUser, isRoomSaved, toggleSavedRoom } = useAuth();
  const room = roomId ? getRoomById(roomId) : undefined;

  const {
    comparedRooms,
    isComparing,
    toggleCompare,
    removeFromCompare,
    clearCompare,
    isCompareModalOpen,
    setIsCompareModalOpen,
    compareNotice,
  } = useRoomComparison();

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [bookingRoom, setBookingRoom] = useState<RoomListing | null>(null);
  const [questionOpen, setQuestionOpen] = useState(false);
  const [questionText, setQuestionText] = useState('');
  const [questionSent, setQuestionSent] = useState(false);

  if (!room) {
    return (
      <div className="max-w-lg mx-auto py-12">
        <Card variant="featured" padding="lg" className="text-center space-y-4">
          <Badge variant="highlight" brutal>
            Listing Not Found
          </Badge>
          <h1 className="text-2xl font-display font-bold text-[#202020]">
            We couldn&apos;t find that accommodation
          </h1>
          <p className="text-sm text-[#737373]">
            The property link may have changed. Return to Find a Room to explore all Phnom Penh listings.
          </p>
          <Button variant="primary" onClick={() => navigate('/find-room')}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Find a Room
          </Button>
        </Card>
      </div>
    );
  }

  const saved = isRoomSaved(room.id);
  const comparing = isComparing(room.id);
  const photos = room.galleryImages.length > 0 ? room.galleryImages : [room.imageUrl];
  const safePhotoIndex = activePhotoIndex % photos.length;
  const match = scoreRoomForQuestionnaire(room, currentUser.questionnaireAnswers);

  const ratingCategories = [
    { label: 'Cleanliness', score: room.ratingBreakdown.cleanliness },
    { label: 'Location', score: room.ratingBreakdown.location },
    { label: 'Facilities', score: room.ratingBreakdown.facilities },
    { label: 'Landlord communication', score: room.ratingBreakdown.communication },
    { label: 'Value for money', score: room.ratingBreakdown.valueForMoney },
  ];

  return (
    <div className="space-y-6 pb-24">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/find-room')}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Find a Room</span>
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={saved ? 'highlight' : 'outline'}
            size="sm"
            onClick={() => toggleSavedRoom(room)}
            aria-pressed={saved}
          >
            <Heart
              className={`h-4 w-4 ${saved ? 'fill-[#202020]' : ''}`}
              aria-hidden="true"
            />
            <span>{saved ? 'Saved' : 'Save Room'}</span>
          </Button>

          <Button
            variant={comparing ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => toggleCompare(room.id)}
            aria-pressed={comparing}
          >
            {comparing ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Comparing</span>
              </>
            ) : (
              <>
                <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                <span>Compare</span>
              </>
            )}
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setBookingRoom(room)}
          >
            <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
            <span>Book Now</span>
          </Button>
        </div>
      </div>

      {/* Large Photo Gallery */}
      <Card variant="featured" padding="none" className="overflow-hidden">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#E5E3DA]">
          <img
            src={photos[safePhotoIndex]}
            alt={`${room.title} — photo ${safePhotoIndex + 1} of ${photos.length}`}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />

          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <Badge variant="lime" brutal>
              {room.availabilityStatus}
            </Badge>
            <Badge variant="blue" brutal>
              {match.score}% Match for You
            </Badge>
            {room.isFeatured && (
              <Badge variant="highlight" brutal>
                Featured Listing
              </Badge>
            )}
          </div>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActivePhotoIndex(
                    (prev) => (prev - 1 + photos.length) % photos.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#FFFFFF]/95 border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center cursor-pointer hover:bg-[#B9E769]"
              >
                <ChevronLeft className="h-5 w-5 text-[#202020]" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setActivePhotoIndex((prev) => (prev + 1) % photos.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#FFFFFF]/95 border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center cursor-pointer hover:bg-[#B9E769]"
              >
                <ChevronRight className="h-5 w-5 text-[#202020]" aria-hidden="true" />
              </button>
              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#202020]/85 text-[#FFFFFF] text-xs font-semibold">
                {safePhotoIndex + 1} / {photos.length}
              </span>
            </>
          )}
        </div>

        {photos.length > 1 && (
          <div className="p-3 bg-[#FFFFFF] border-t-2 border-[#242424] flex items-center gap-2.5 overflow-x-auto">
            {photos.map((photoUrl, idx) => (
              <button
                key={`${photoUrl}-${idx}`}
                type="button"
                onClick={() => setActivePhotoIndex(idx)}
                aria-label={`View photo ${idx + 1}`}
                aria-pressed={idx === safePhotoIndex}
                className={`relative h-16 w-24 rounded-xl overflow-hidden shrink-0 cursor-pointer transition-all ${
                  idx === safePhotoIndex
                    ? 'border-2 border-[#242424] ring-2 ring-[#B9E769]'
                    : 'border border-[#E5E3DA] opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={photoUrl}
                  alt={`${room.title} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </Card>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Details Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Overview */}
          <Card variant="clean" padding="lg" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="neutral">{room.roomType}</Badge>
                <Badge variant="neutral">{room.accommodationStyle}</Badge>
                <Badge variant="neutral">{room.furnishing}</Badge>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#202020]">
                <Star
                  className="h-4 w-4 fill-[#FFD166] text-[#242424]"
                  aria-hidden="true"
                />
                {room.averageRating.toFixed(1)}
                <span className="text-xs font-normal text-[#737373]">
                  ({room.reviewCount} sample reviews)
                </span>
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
                {room.title}
              </h1>
              <p className="text-sm text-[#737373] flex flex-wrap items-center gap-1.5 mt-1.5">
                <MapPin className="h-4 w-4 text-[#202020] shrink-0" aria-hidden="true" />
                <span className="font-medium text-[#202020]">
                  {room.fullAddress}
                </span>
                <span>&middot; {room.campusProximity}</span>
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#202020]/85 leading-relaxed pt-2 border-t border-[#E5E3DA]">
              {room.fullDescription}
            </p>
          </Card>

          {/* Room Specifications & Availability */}
          <Card variant="clean" padding="lg" className="space-y-4">
            <h2 className="text-lg font-display font-bold text-[#202020]">
              Room Specifications &amp; Availability
            </h2>
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <dt className="text-[#737373]">Room Size</dt>
                <dd className="font-bold text-[#202020] mt-0.5">
                  {room.sizeSqm} m&sup2;
                </dd>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <dt className="text-[#737373]">Floor</dt>
                <dd className="font-bold text-[#202020] mt-0.5">
                  {room.floorLabel}
                </dd>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <dt className="text-[#737373]">Bed &amp; Desk</dt>
                <dd className="font-bold text-[#202020] mt-0.5">
                  {room.bedSetup}
                </dd>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <dt className="text-[#737373]">Bathroom</dt>
                <dd className="font-bold text-[#202020] mt-0.5">
                  {room.bathroomType}
                </dd>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <dt className="text-[#737373]">Minimum Lease</dt>
                <dd className="font-bold text-[#202020] mt-0.5">
                  {room.minLeaseMonths} Months
                </dd>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <dt className="text-[#737373]">Available From</dt>
                <dd className="font-bold text-[#202020] mt-0.5">
                  {room.availableFrom} ({room.availabilityStatus})
                </dd>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] sm:col-span-2">
                <dt className="text-[#737373]">Electricity &amp; Utilities</dt>
                <dd className="font-bold text-[#202020] mt-0.5">
                  {room.electricityRate} &middot; {room.waterWifiTerms}
                </dd>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <dt className="text-[#737373]">Security Deposit</dt>
                <dd className="font-bold text-[#202020] mt-0.5">
                  ${room.depositUsd} ({room.depositTerms})
                </dd>
              </div>
            </dl>
          </Card>

          {/* Facilities */}
          <Card variant="clean" padding="lg" className="space-y-4">
            <h2 className="text-lg font-display font-bold text-[#202020]">
              Included Facilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {room.facilities.map((fac) => {
                const meta = FACILITY_OPTIONS.find((f) => f.value === fac);
                return (
                  <div
                    key={fac}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]"
                  >
                    <span className="h-8 w-8 rounded-lg bg-[#B9E769] border border-[#242424] flex items-center justify-center shrink-0">
                      <QuestionnaireIcon
                        name={meta?.icon ?? 'CheckCircle2'}
                        className="h-4 w-4 text-[#202020]"
                      />
                    </span>
                    <span className="text-sm font-semibold text-[#202020]">
                      {getFacilityLabel(fac)}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Rental Rules */}
          <Card variant="clean" padding="lg" className="space-y-3">
            <h2 className="text-lg font-display font-bold text-[#202020]">
              House &amp; Rental Rules
            </h2>
            <ul className="space-y-2">
              {room.rentalRules.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-2.5 text-sm text-[#202020]"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-[#202020] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Reviews & Ratings (Explicitly Demonstration Data) */}
          <Card variant="clean" padding="lg" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-display font-bold text-[#202020] flex items-center gap-2">
                  <Star
                    className="h-5 w-5 fill-[#FFD166] text-[#242424]"
                    aria-hidden="true"
                  />
                  <span>
                    {room.averageRating.toFixed(1)} &middot; Ratings &amp; Sample Reviews
                  </span>
                </h2>
              </div>
              <Badge variant="highlight" brutal>
                Demonstration Data Only
              </Badge>
            </div>

            <div className="p-3.5 rounded-xl bg-[#A8C7FA]/25 border border-[#242424] flex items-start gap-2.5 text-xs text-[#202020]">
              <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Prototype Notice:</strong> All ratings, category scores, and
                written reviews below are fictional sample demonstration data to
                preview the RoomMate interface and are not verified customer reviews.
              </p>
            </div>

            {/* 5 Rating Categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ratingCategories.map((cat) => (
                <div key={cat.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#202020]">
                    <span>{cat.label}</span>
                    <span>{cat.score.toFixed(1)} / 5.0</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#F8F7F2] border border-[#242424] overflow-hidden">
                    <div
                      className="h-full bg-[#B9E769]"
                      style={{ width: `${(cat.score / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Sample Review Cards */}
            <div className="space-y-3 pt-2 border-t border-[#E5E3DA]">
              {room.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#E5E3DA] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar
                        src={rev.reviewerAvatar}
                        alt={rev.reviewerName}
                        fullName={rev.reviewerName}
                        size="md"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#202020] truncate">
                          {rev.reviewerName}
                        </p>
                        <p className="text-xs text-[#737373] truncate">
                          {rev.reviewerRole} &middot; {rev.date}
                        </p>
                      </div>
                    </div>
                    <Badge variant="neutral">
                      <Star
                        className="h-3 w-3 fill-[#FFD166] text-[#242424]"
                        aria-hidden="true"
                      />
                      {rev.rating.toFixed(1)}
                    </Badge>
                  </div>
                  <p className="text-sm text-[#202020]/85 leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Sticky Pricing & Host Sidebar */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <Card variant="featured" padding="lg" className="space-y-4">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#E5E3DA]">
              <div>
                <span className="text-3xl font-display font-bold text-[#202020]">
                  ${room.monthlyRentUsd}
                </span>
                <span className="text-sm text-[#737373]"> USD / month</span>
              </div>
              <Badge variant="lime" brutal>
                {room.availabilityStatus}
              </Badge>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#737373]">Refundable Deposit</span>
                <span className="font-semibold text-[#202020]">
                  ${room.depositUsd} USD
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#737373]">Electricity</span>
                <span className="font-semibold text-[#202020]">
                  {room.electricityRate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#737373]">Minimum Lease</span>
                <span className="font-semibold text-[#202020]">
                  {room.minLeaseMonths} Months
                </span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => setBookingRoom(room)}
              >
                <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                <span>Book Now</span>
              </Button>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={saved ? 'highlight' : 'outline'}
                  size="sm"
                  onClick={() => toggleSavedRoom(room)}
                >
                  <Heart
                    className={`h-4 w-4 ${saved ? 'fill-[#202020]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{saved ? 'Saved' : 'Favorite'}</span>
                </Button>

                <Button
                  variant={comparing ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={() => toggleCompare(room.id)}
                >
                  {comparing ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Comparing</span>
                    </>
                  ) : (
                    <>
                      <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                      <span>Compare</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>

          {/* Property Owner Information Card */}
          <Card variant="clean" padding="md" className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar
                src={room.owner.avatarUrl}
                alt={room.owner.name}
                fullName={room.owner.name}
                size="lg"
                verified={room.owner.verifiedHost}
              />
              <div className="min-w-0">
                <p className="text-base font-display font-bold text-[#202020] truncate">
                  {room.owner.name}
                </p>
                <p className="text-xs text-[#737373] truncate">{room.owner.role}</p>
                <div className="flex items-center gap-1 mt-1 text-[11px] font-semibold text-[#202020]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#202020]" aria-hidden="true" />
                  <span>Demo Host Profile</span>
                </div>
              </div>
            </div>

            <dl className="space-y-1.5 text-xs pt-2 border-t border-[#E5E3DA]">
              <div className="flex justify-between">
                <dt className="text-[#737373]">Response Rate</dt>
                <dd className="font-semibold text-[#202020]">
                  {room.owner.responseRate} ({room.owner.responseTime})
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#737373]">Languages</dt>
                <dd className="font-semibold text-[#202020]">
                  {room.owner.languages.join(', ')}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#737373]">Contact</dt>
                <dd className="font-semibold text-[#202020] inline-flex items-center gap-1">
                  <Phone className="h-3 w-3" aria-hidden="true" />
                  {room.owner.phone}
                </dd>
              </div>
            </dl>

            <Button
              variant="outline"
              size="sm"
              fullWidth
              onClick={() => {
                setQuestionOpen((prev) => !prev);
                setQuestionSent(false);
              }}
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Ask {room.owner.name.split(' ')[0]} a Question</span>
            </Button>

            {questionOpen && (
              <div className="space-y-2 pt-2 border-t border-[#E5E3DA]">
                {questionSent ? (
                  <p
                    role="status"
                    className="p-2.5 rounded-xl bg-[#B9E769]/35 border border-[#242424] text-xs font-semibold text-[#202020]"
                  >
                    Demo inquiry sent to {room.owner.name}! Use Book Now to submit a formal request.
                  </p>
                ) : (
                  <>
                    <textarea
                      rows={2}
                      value={questionText}
                      onChange={(e) => setQuestionText(e.target.value)}
                      placeholder="Ask about viewing hours or utility bills..."
                      className="w-full rounded-xl bg-[#F8F7F2] border border-[#D6D3C9] p-2.5 text-xs text-[#202020] focus:outline-none focus:border-[#242424]"
                    />
                    <Button
                      variant="secondary"
                      size="sm"
                      fullWidth
                      disabled={!questionText.trim()}
                      onClick={() => {
                        setQuestionSent(true);
                        setQuestionText('');
                      }}
                    >
                      Send Quick Message (Demo)
                    </Button>
                  </>
                )}
              </div>
            )}
          </Card>
        </aside>
      </div>

      {/* Floating Compare Tray & Modals */}
      <CompareTrayBar
        rooms={comparedRooms}
        notice={compareNotice}
        onRemove={removeFromCompare}
        onClearAll={clearCompare}
        onOpenCompare={() => setIsCompareModalOpen(true)}
      />

      <CompareRoomsModal
        isOpen={isCompareModalOpen}
        rooms={comparedRooms}
        onClose={() => setIsCompareModalOpen(false)}
        onRemoveRoom={removeFromCompare}
        onClearAll={clearCompare}
        onBookRoom={(selectedRoom) => setBookingRoom(selectedRoom)}
      />

      <BookingRequestModal
        room={bookingRoom}
        onClose={() => setBookingRoom(null)}
      />
    </div>
  );
}
