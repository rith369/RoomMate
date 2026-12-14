import {
  CalendarCheck2,
  Heart,
  MapPin,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Avatar, Badge, Button, Card, ModalDialog } from '../ui';

interface DemoAccountOverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSwitchModal: () => void;
}

export function DemoAccountOverviewModal({
  isOpen,
  onClose,
  onOpenSwitchModal,
}: DemoAccountOverviewModalProps) {
  const { currentUser, resetDemoData, setQuestionnaireCompleted } = useAuth();
  const navigate = useNavigate();

  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Pre-Populated Demo Account Snapshot"
      subtitle="Persisted in browser LocalStorage across reloads and route changes."
      maxWidthClass="max-w-3xl"
      footer={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setQuestionnaireCompleted(!currentUser.questionnaireCompleted);
            }}
          >
            {currentUser.questionnaireCompleted
              ? 'Mark Questionnaire Incomplete'
              : 'Mark Questionnaire Complete'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              resetDemoData();
            }}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Reset Demo Data
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              onClose();
              onOpenSwitchModal();
            }}
          >
            <UserCheck className="h-4 w-4" aria-hidden="true" />
            Switch Demo Persona
          </Button>
          <Button variant="primary" size="sm" onClick={onClose}>
            Done
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Profile Header */}
        <Card variant="featured" padding="sm" className="bg-[#F8F7F2]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Avatar
              src={currentUser.avatarUrl}
              alt={currentUser.fullName}
              fullName={currentUser.fullName}
              size="xl"
              verified={currentUser.verifiedId}
            />
            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-display font-bold text-[#202020]">
                  {currentUser.fullName}
                </h2>
                <Badge variant="lime" brutal>
                  {currentUser.roleType}
                </Badge>
                {currentUser.verifiedId && (
                  <Badge variant="blue">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    ID Verified
                  </Badge>
                )}
                <Badge
                  variant={
                    currentUser.questionnaireCompleted ? 'lime' : 'highlight'
                  }
                >
                  Questionnaire:{' '}
                  {currentUser.questionnaireCompleted
                    ? 'Completed'
                    : 'Incomplete'}
                </Badge>
              </div>
              <p className="text-sm font-medium text-[#202020]">
                {currentUser.roleTitle} &middot; {currentUser.organization}
              </p>
              <p className="text-xs text-[#737373] flex flex-wrap items-center gap-3">
                <span>
                  {currentUser.gender ?? currentUser.questionnaireAnswers.gender} &middot; Age{' '}
                  {currentUser.age} &middot; From{' '}
                  {currentUser.hometown ?? currentUser.questionnaireAnswers.hometown}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {currentUser.currentDistrict}, Phnom Penh
                </span>
                <span>{currentUser.email}</span>
                <span>{currentUser.phone}</span>
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm text-[#737373] leading-relaxed border-t border-[#E5E3DA] pt-3">
            {currentUser.bio}
          </p>
        </Card>

        {/* Saved Rooms */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-display font-bold uppercase tracking-wider text-[#202020] flex items-center gap-2">
              <Heart className="h-4 w-4 text-[#202020]" aria-hidden="true" />
              Saved Accommodations ({currentUser.savedRooms.length})
            </h2>
            <span className="text-xs text-[#737373]">Monthly USD Pricing</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentUser.savedRooms.map((room) => (
              <Card key={room.id} variant="clean" padding="sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#202020] leading-snug">
                      {room.title}
                    </p>
                    <p className="text-xs text-[#737373] mt-0.5">
                      {room.street}, {room.district}
                    </p>
                  </div>
                  <Badge variant="highlight" brutal>
                    ${room.monthlyRentUsd}/mo
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  <Badge variant="neutral">{room.roomType}</Badge>
                  {room.highlights.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-[#F8F7F2] text-[#737373] border border-[#E5E3DA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Roommate Preferences */}
        <section className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-display font-bold uppercase tracking-wider text-[#202020] flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#202020]" aria-hidden="true" />
              Roommate Compatibility Preferences
            </h2>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/questionnaire');
              }}
              className="text-xs font-semibold text-[#202020] underline underline-offset-4 hover:text-[#737373] cursor-pointer"
            >
              Edit Questionnaire
            </button>
          </div>
          <Card variant="clean" padding="sm">
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <dt className="text-[#737373]">Monthly Budget</dt>
                <dd className="font-semibold text-[#202020] mt-0.5">
                  ${currentUser.roommatePreferences.budgetMinUsd} &ndash; $
                  {currentUser.roommatePreferences.budgetMaxUsd} USD
                </dd>
              </div>
              <div>
                <dt className="text-[#737373]">Target Move-In</dt>
                <dd className="font-semibold text-[#202020] mt-0.5">
                  {currentUser.roommatePreferences.moveInDate}
                </dd>
              </div>
              <div>
                <dt className="text-[#737373]">Roommate Match</dt>
                <dd className="font-semibold text-[#202020] mt-0.5">
                  {currentUser.roommatePreferences.genderPreference}
                </dd>
              </div>
              <div>
                <dt className="text-[#737373]">Sleep Schedule</dt>
                <dd className="font-semibold text-[#202020] mt-0.5">
                  {currentUser.roommatePreferences.sleepSchedule}
                </dd>
              </div>
              <div>
                <dt className="text-[#737373]">Cleanliness</dt>
                <dd className="font-semibold text-[#202020] mt-0.5">
                  {currentUser.roommatePreferences.cleanlinessLevel}
                </dd>
              </div>
              <div>
                <dt className="text-[#737373]">Preferred Districts</dt>
                <dd className="font-semibold text-[#202020] mt-0.5">
                  {currentUser.roommatePreferences.preferredDistricts.join(', ')}
                </dd>
              </div>
            </dl>
          </Card>
        </section>

        {/* Booking & Payment History */}
        <section className="space-y-2.5">
          <h2 className="text-sm font-display font-bold uppercase tracking-wider text-[#202020] flex items-center gap-2">
            <CalendarCheck2 className="h-4 w-4 text-[#202020]" aria-hidden="true" />
            Booking &amp; Rental Payment History ({currentUser.bookings.length})
          </h2>
          <div className="space-y-3">
            {currentUser.bookings.map((booking) => (
              <Card key={booking.id} variant="clean" padding="sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#202020]">
                      {booking.propertyTitle} &mdash; {booking.roomLabel}
                    </p>
                    <p className="text-xs text-[#737373] mt-0.5">
                      {booking.street}, {booking.district} &middot; Lease{' '}
                      {booking.leaseStart} to {booking.leaseEnd}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        booking.status === 'Confirmed'
                          ? 'lime'
                          : booking.status === 'Completed'
                            ? 'blue'
                            : booking.status === 'Pending'
                              ? 'highlight'
                              : 'neutral'
                      }
                      brutal
                    >
                      {booking.status}
                    </Badge>
                    <span className="text-sm font-bold text-[#202020]">
                      ${booking.monthlyRentUsd}/mo
                    </span>
                  </div>
                </div>
                <div className="mt-3 pt-2.5 border-t border-[#E5E3DA] flex flex-wrap gap-2">
                  {booking.payments.map((pay) => (
                    <span
                      key={pay.id}
                      className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-[#F8F7F2] border border-[#E5E3DA]"
                    >
                      <span className="font-medium text-[#202020]">
                        {pay.label}:
                      </span>
                      <span className="font-bold text-[#202020]">
                        ${pay.amountUsd}
                      </span>
                      <span
                        className={`font-semibold ${
                          pay.status === 'Paid'
                            ? 'text-emerald-700'
                            : 'text-amber-700'
                        }`}
                      >
                        ({pay.status})
                      </span>
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </ModalDialog>
  );
}
