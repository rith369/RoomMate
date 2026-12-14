import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import type { BookingSummary, RoomListing } from '../../types';
import { Badge, Button, Card, ModalDialog } from '../ui';

interface BookingRequestModalProps {
  room: RoomListing | null;
  onClose: () => void;
}

const MESSAGE_PRESETS = [
  "Hi! I'd love to schedule an in-person viewing this week and reserve from my move-in date.",
  'Hello! Is state EDC electricity billing included on the lease and is moto parking available?',
];

export function BookingRequestModal({
  room,
  onClose,
}: BookingRequestModalProps) {
  const { currentUser, submitBookingRequest } = useAuth();
  const navigate = useNavigate();

  const [moveInDate, setMoveInDate] = useState('');
  const [leaseMonths, setLeaseMonths] = useState<number>(6);
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [submittedBooking, setSubmittedBooking] =
    useState<BookingSummary | null>(null);

  useEffect(() => {
    if (!room) return;
    setMoveInDate(
      currentUser.questionnaireAnswers.moveInDate || room.availableFrom
    );
    setLeaseMonths(Math.max(4, room.minLeaseMonths));
    setMessage('');
    setErrorText(null);
    setSubmittedBooking(null);
  }, [room, currentUser.questionnaireAnswers.moveInDate]);

  if (!room) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!moveInDate) {
      setErrorText('Please choose your preferred move-in date.');
      return;
    }
    if (message.trim().length < 8) {
      setErrorText(
        'Please write a short message (at least 8 characters) to the property manager.'
      );
      return;
    }

    const booking = submitBookingRequest({
      room,
      moveInDate,
      leaseMonths,
      message,
    });
    setSubmittedBooking(booking);
  };

  return (
    <ModalDialog
      isOpen={Boolean(room)}
      onClose={onClose}
      title={
        submittedBooking
          ? 'Booking Request Submitted'
          : 'Request Room Booking'
      }
      subtitle={
        submittedBooking
          ? 'Saved locally in My Bookings (demo prototype — no real payment charged).'
          : 'Send a simulated booking & viewing request to the property manager.'
      }
      maxWidthClass="max-w-lg"
    >
      {submittedBooking ? (
        <div className="space-y-5">
          <Card variant="tinted-lime" padding="md" className="space-y-2.5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[#202020]" aria-hidden="true" />
              <h2 className="text-lg font-display font-bold text-[#202020]">
                Request Saved ({submittedBooking.id.toUpperCase()})
              </h2>
            </div>
            <p className="text-sm text-[#202020]/85 leading-relaxed">
              Your simulated booking request for{' '}
              <strong>{room.title}</strong> ({submittedBooking.leaseStart} to{' '}
              {submittedBooking.leaseEnd}) has been saved to LocalStorage under{' '}
              <strong>{currentUser.fullName}</strong>.
            </p>
          </Card>

          <div className="p-4 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#737373]">Monthly Rent</span>
              <span className="font-bold text-[#202020]">
                ${submittedBooking.monthlyRentUsd} USD/mo
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#737373]">Status</span>
              <Badge variant="highlight">{submittedBooking.status}</Badge>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-2.5">
            <Button variant="outline" size="sm" onClick={onClose}>
              Continue Browsing
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                onClose();
                navigate('/my-bookings');
              }}
            >
              <span>View in My Bookings</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Room Summary Box */}
          <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-[#E5E3DA] flex items-center gap-3.5">
            <img
              src={room.imageUrl}
              alt={room.title}
              className="h-16 w-20 rounded-xl object-cover border border-[#242424] shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-display font-bold text-[#202020] truncate">
                {room.title}
              </p>
              <p className="text-xs text-[#737373] flex items-center gap-1 mt-0.5">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{room.district}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                <Badge variant="lime" brutal>
                  ${room.monthlyRentUsd}/mo
                </Badge>
                <span className="text-[11px] text-[#737373]">
                  Deposit: ${room.depositUsd} &middot; Host: {room.owner.name}
                </span>
              </div>
            </div>
          </div>

          {/* Preferred Move-In Date */}
          <div className="space-y-1.5">
            <label
              htmlFor="booking-move-in"
              className="block text-sm font-semibold text-[#202020]"
            >
              Preferred Move-In Date
              <span className="text-red-700 ml-0.5" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative">
              <Calendar
                className="h-4 w-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="booking-move-in"
                type="date"
                required
                value={moveInDate}
                onChange={(e) => {
                  setMoveInDate(e.target.value);
                  setErrorText(null);
                }}
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] pl-10 pr-3.5 text-sm text-[#202020] focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
              />
            </div>
          </div>

          {/* Lease Duration */}
          <fieldset className="space-y-1.5">
            <legend className="text-sm font-semibold text-[#202020]">
              Intended Lease Length
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {[4, 6, 12].map((months) => {
                const disabled = months < room.minLeaseMonths;
                const selected = leaseMonths === months;
                return (
                  <label
                    key={months}
                    className={`p-2.5 rounded-xl text-center text-xs font-bold border transition-all ${
                      disabled
                        ? 'opacity-45 cursor-not-allowed bg-[#F8F7F2] border-[#E5E3DA] text-[#737373]'
                        : selected
                          ? 'bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-[#202020] cursor-pointer'
                          : 'bg-[#FFFFFF] border-[#E5E3DA] text-[#202020] hover:border-[#242424] cursor-pointer'
                    }`}
                  >
                    <input
                      type="radio"
                      name="leaseMonths"
                      value={months}
                      disabled={disabled}
                      checked={selected}
                      onChange={() => setLeaseMonths(months)}
                      className="sr-only"
                    />
                    {months} Months
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Short Message */}
          <div className="space-y-1.5">
            <label
              htmlFor="booking-message"
              className="block text-sm font-semibold text-[#202020]"
            >
              Short Message to {room.owner.name}
              <span className="text-red-700 ml-0.5" aria-hidden="true">
                *
              </span>
            </label>
            <textarea
              id="booking-message"
              rows={3}
              required
              placeholder="Introduce yourself, mention your university/workplace, or ask about viewing times..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setErrorText(null);
              }}
              className="w-full rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] p-3 text-sm text-[#202020] placeholder:text-[#737373]/75 focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
            />
            <div className="flex flex-wrap gap-1.5">
              {MESSAGE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setMessage(preset);
                    setErrorText(null);
                  }}
                  className="text-left text-[11px] px-2.5 py-1 rounded-full bg-[#F8F7F2] border border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020] cursor-pointer"
                >
                  + Use sample intro
                </button>
              ))}
            </div>
          </div>

          {errorText && (
            <div
              role="alert"
              className="p-3 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 text-xs font-medium flex items-start gap-2"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorText}</span>
            </div>
          )}

          <div className="pt-2 flex flex-wrap justify-end gap-2.5">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Submit Booking Request (Demo)
            </Button>
          </div>
        </form>
      )}
    </ModalDialog>
  );
}
