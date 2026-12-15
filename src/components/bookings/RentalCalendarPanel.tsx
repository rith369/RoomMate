import { useMemo, useState } from 'react';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Wallet,
} from 'lucide-react';
import type { BookingSummary, PaymentRecord } from '../../types';
import { Badge, Button, Card } from '../ui';

interface RentalCalendarPanelProps {
  bookings: BookingSummary[];
  onSelectBooking: (booking: BookingSummary) => void;
  onSelectPayment: (payment: PaymentRecord) => void;
  onRequestMarkPaid: (payment: PaymentRecord) => void;
}

type CalendarEventTone = 'overdue' | 'due' | 'paid' | 'milestone';

interface CalendarEvent {
  id: string;
  date: string;
  tone: CalendarEventTone;
  badgeLabel: string;
  title: string;
  subtitle: string;
  amountUsd?: number;
  booking: BookingSummary;
  payment?: PaymentRecord;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function toIsoDate(year: number, monthIndex0: number, day: number): string {
  return `${year}-${pad2(monthIndex0 + 1)}-${pad2(day)}`;
}

function parseIsoParts(iso: string): {
  year: number;
  monthIndex0: number;
  day: number;
} | null {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((p) => Number.isNaN(p))) {
    return null;
  }
  return {
    year: parts[0],
    monthIndex0: parts[1] - 1,
    day: parts[2],
  };
}

function subtractDaysIso(iso: string, days: number): string | null {
  const parsed = parseIsoParts(iso);
  if (!parsed) return null;
  const dt = new Date(parsed.year, parsed.monthIndex0, parsed.day - days);
  return toIsoDate(dt.getFullYear(), dt.getMonth(), dt.getDate());
}

function formatReadableDate(iso: string): string {
  const parsed = parseIsoParts(iso);
  if (!parsed) return iso;
  const dt = new Date(parsed.year, parsed.monthIndex0, parsed.day);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(dt);
}

function formatMonthTitle(year: number, monthIndex0: number): string {
  const dt = new Date(year, monthIndex0, 1);
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(dt);
}

function getTodayIso(): string {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

const DOT_CLASS: Record<CalendarEventTone, string> = {
  overdue: 'bg-red-600',
  due: 'bg-[#FFD166] border border-[#242424]',
  paid: 'bg-[#B9E769] border border-[#242424]',
  milestone: 'bg-[#A8C7FA] border border-[#242424]',
};

const TONE_BADGE_VARIANT: Record<
  CalendarEventTone,
  'highlight' | 'lime' | 'blue' | 'neutral'
> = {
  overdue: 'highlight',
  due: 'highlight',
  paid: 'lime',
  milestone: 'blue',
};

export function RentalCalendarPanel({
  bookings,
  onSelectBooking,
  onSelectPayment,
  onRequestMarkPaid,
}: RentalCalendarPanelProps) {
  const todayIso = useMemo(() => getTodayIso(), []);
  const todayParts = useMemo(
    () => parseIsoParts(todayIso) ?? { year: 2026, monthIndex0: 11, day: 15 },
    [todayIso]
  );

  const events = useMemo<CalendarEvent[]>(() => {
    const list: CalendarEvent[] = [];

    for (const booking of bookings) {
      for (const payment of booking.payments) {
        const tone: CalendarEventTone =
          payment.status === 'Overdue'
            ? 'overdue'
            : payment.status === 'Paid'
              ? 'paid'
              : 'due';

        list.push({
          id: `evt-pay-${payment.id}`,
          date: payment.dueDate,
          tone,
          badgeLabel: payment.status,
          title: payment.label,
          subtitle: booking.propertyTitle,
          amountUsd: payment.amountUsd,
          booking,
          payment,
        });
      }

      if (booking.status !== 'Cancelled' && booking.status !== 'Rejected') {
        list.push({
          id: `evt-movein-${booking.id}`,
          date: booking.moveInDate,
          tone: 'milestone',
          badgeLabel: 'Move-In',
          title: `Move-In: ${booking.propertyTitle}`,
          subtitle: `${booking.roomLabel} · ${booking.district}`,
          booking,
        });

        if (booking.status === 'Confirmed') {
          const noticeIso = subtractDaysIso(booking.leaseEnd, 30);
          if (noticeIso) {
            list.push({
              id: `evt-notice-${booking.id}`,
              date: noticeIso,
              tone: 'due',
              badgeLabel: '30-Day Notice',
              title: `Renewal / Move-Out Notice (${booking.propertyTitle})`,
              subtitle: `30 days before lease ends on ${formatReadableDate(booking.leaseEnd)}`,
              booking,
            });
          }
        }

        list.push({
          id: `evt-leaseend-${booking.id}`,
          date: booking.leaseEnd,
          tone: 'milestone',
          badgeLabel: 'Lease End',
          title: `Lease Ends: ${booking.propertyTitle}`,
          subtitle: `${booking.roomLabel} · ${booking.district}`,
          booking,
        });
      }
    }

    const tonePriority: Record<CalendarEventTone, number> = {
      overdue: 0,
      due: 1,
      milestone: 2,
      paid: 3,
    };

    return list.sort((a, b) => {
      const dateCmp = a.date.localeCompare(b.date);
      if (dateCmp !== 0) return dateCmp;
      return tonePriority[a.tone] - tonePriority[b.tone];
    });
  }, [bookings]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const evt of events) {
      const bucket = map.get(evt.date);
      if (bucket) {
        bucket.push(evt);
      } else {
        map.set(evt.date, [evt]);
      }
    }
    return map;
  }, [events]);

  const pickDefaultDateForMonth = (
    year: number,
    monthIndex0: number,
    fallbackIso: string
  ): string => {
    const prefix = `${year}-${pad2(monthIndex0 + 1)}-`;
    const monthEvents = events.filter((e) => e.date.startsWith(prefix));
    const actionable = monthEvents.find(
      (e) => e.tone === 'overdue' || e.tone === 'due'
    );
    if (actionable) return actionable.date;
    if (monthEvents.length > 0) return monthEvents[0].date;
    return fallbackIso;
  };

  const [viewMonth, setViewMonth] = useState<{ year: number; monthIndex0: number }>(
    () => ({
      year: todayParts.year,
      monthIndex0: todayParts.monthIndex0,
    })
  );

  const [selectedDate, setSelectedDate] = useState<string>(() =>
    pickDefaultDateForMonth(
      todayParts.year,
      todayParts.monthIndex0,
      todayIso
    )
  );

  const daysInMonth = new Date(
    viewMonth.year,
    viewMonth.monthIndex0 + 1,
    0
  ).getDate();
  const firstDayOfWeek = new Date(
    viewMonth.year,
    viewMonth.monthIndex0,
    1
  ).getDay();

  const handleChangeMonth = (delta: number) => {
    const nextDt = new Date(viewMonth.year, viewMonth.monthIndex0 + delta, 1);
    const nextYear = nextDt.getFullYear();
    const nextMonth0 = nextDt.getMonth();
    setViewMonth({ year: nextYear, monthIndex0: nextMonth0 });

    const fallback =
      nextYear === todayParts.year && nextMonth0 === todayParts.monthIndex0
        ? todayIso
        : toIsoDate(nextYear, nextMonth0, 1);
    setSelectedDate(pickDefaultDateForMonth(nextYear, nextMonth0, fallback));
  };

  const handleGoToday = () => {
    setViewMonth({
      year: todayParts.year,
      monthIndex0: todayParts.monthIndex0,
    });
    setSelectedDate(todayIso);
  };

  const handleJumpToEventDate = (iso: string) => {
    const parsed = parseIsoParts(iso);
    if (parsed) {
      setViewMonth({
        year: parsed.year,
        monthIndex0: parsed.monthIndex0,
      });
    }
    setSelectedDate(iso);
  };

  const selectedDayEvents = eventsByDate.get(selectedDate) ?? [];

  const nextUpcomingEvents = useMemo(() => {
    return events
      .filter(
        (evt) =>
          evt.tone === 'overdue' ||
          (evt.date >= todayIso && evt.tone !== 'paid')
      )
      .slice(0, 3);
  }, [events, todayIso]);

  return (
    <Card variant="featured" padding="md" className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#202020]">
            <CalendarIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Rental Calendar
          </span>
          <p className="text-xs text-[#737373] mt-0.5">
            Track rent due dates &amp; lease milestones
          </p>
        </div>
        <button
          type="button"
          onClick={handleGoToday}
          className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F8F7F2] hover:bg-[#B9E769] text-[#202020] border border-[#242424] transition-colors cursor-pointer shrink-0"
        >
          Today
        </button>
      </div>

      {/* Month Switcher */}
      <div className="flex items-center justify-between gap-2 bg-[#F8F7F2] px-2.5 py-1.5 rounded-xl border border-[#E5E3DA]">
        <button
          type="button"
          onClick={() => handleChangeMonth(-1)}
          aria-label="Previous month"
          className="h-9 w-9 rounded-lg bg-[#FFFFFF] border border-[#E5E3DA] hover:border-[#242424] flex items-center justify-center cursor-pointer transition-colors"
        >
          <ChevronLeft className="h-4 w-4 text-[#202020]" aria-hidden="true" />
        </button>

        <h2 className="text-sm sm:text-base font-display font-bold text-[#202020]">
          {formatMonthTitle(viewMonth.year, viewMonth.monthIndex0)}
        </h2>

        <button
          type="button"
          onClick={() => handleChangeMonth(1)}
          aria-label="Next month"
          className="h-9 w-9 rounded-lg bg-[#FFFFFF] border border-[#E5E3DA] hover:border-[#242424] flex items-center justify-center cursor-pointer transition-colors"
        >
          <ChevronRight className="h-4 w-4 text-[#202020]" aria-hidden="true" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div>
        <div className="grid grid-cols-7 gap-1 mb-1">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="text-center text-[11px] font-bold text-[#737373] py-1"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
            <div key={`blank-${idx}`} aria-hidden="true" className="min-h-[42px]" />
          ))}

          {Array.from({ length: daysInMonth }, (_, idx) => {
            const dayNum = idx + 1;
            const iso = toIsoDate(viewMonth.year, viewMonth.monthIndex0, dayNum);
            const dayEvents = eventsByDate.get(iso) ?? [];
            const isSelected = selectedDate === iso;
            const isToday = iso === todayIso;
            const hasOverdue = dayEvents.some((e) => e.tone === 'overdue');
            const hasDue = dayEvents.some((e) => e.tone === 'due');

            let cellStyle =
              'text-[#202020] border border-transparent hover:bg-[#F8F7F2] hover:border-[#E5E3DA]';

            if (isSelected) {
              cellStyle =
                'bg-[#202020] text-[#FFFFFF] border-2 border-[#242424] shadow-[2px_2px_0px_#B9E769] font-bold';
            } else if (hasOverdue) {
              cellStyle =
                'bg-red-50 text-red-900 border border-red-300 hover:border-[#242424] font-bold';
            } else if (hasDue) {
              cellStyle =
                'bg-[#FFD166]/25 text-[#202020] border border-[#242424]/25 hover:border-[#242424] font-bold';
            } else if (isToday) {
              cellStyle =
                'bg-[#F8F7F2] text-[#202020] border-2 border-[#242424] font-bold';
            }

            const eventCountText =
              dayEvents.length > 0
                ? `, ${dayEvents.length} ${dayEvents.length === 1 ? 'event' : 'events'}`
                : '';

            return (
              <button
                key={iso}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${formatReadableDate(iso)}${eventCountText}`}
                onClick={() => setSelectedDate(iso)}
                className={`min-h-[42px] rounded-xl flex flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] ${cellStyle}`}
              >
                <span className="leading-none">{dayNum}</span>
                {dayEvents.length > 0 && (
                  <span className="flex items-center gap-0.5" aria-hidden="true">
                    {dayEvents.slice(0, 3).map((evt) => (
                      <span
                        key={evt.id}
                        className={`h-1.5 w-1.5 rounded-full ${DOT_CLASS[evt.tone]}`}
                      />
                    ))}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-[11px] text-[#737373]">
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-red-600" aria-hidden="true" />
          Overdue
        </span>
        <span className="inline-flex items-center gap-1">
          <span
            className="h-2 w-2 rounded-full bg-[#FFD166] border border-[#242424]"
            aria-hidden="true"
          />
          Due / Notice
        </span>
        <span className="inline-flex items-center gap-1">
          <span
            className="h-2 w-2 rounded-full bg-[#B9E769] border border-[#242424]"
            aria-hidden="true"
          />
          Paid
        </span>
        <span className="inline-flex items-center gap-1">
          <span
            className="h-2 w-2 rounded-full bg-[#A8C7FA] border border-[#242424]"
            aria-hidden="true"
          />
          Lease Date
        </span>
      </div>

      {/* Selected Day Events */}
      <div className="pt-3 border-t border-[#E5E3DA] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#202020]">
            {formatReadableDate(selectedDate)}
          </h3>
          <span className="text-[11px] text-[#737373]">
            {selectedDayEvents.length === 0
              ? 'No events'
              : `${selectedDayEvents.length} ${selectedDayEvents.length === 1 ? 'item' : 'items'}`}
          </span>
        </div>

        {selectedDayEvents.length === 0 ? (
          <p className="text-xs text-[#737373] bg-[#F8F7F2] p-3 rounded-xl border border-[#E5E3DA]">
            No rent due or lease milestone on this date. Pick a marked date or check upcoming dates below.
          </p>
        ) : (
          <div className="space-y-2">
            {selectedDayEvents.map((evt) => {
              const canMarkPaid =
                Boolean(evt.payment) && evt.payment?.status !== 'Paid';

              return (
                <div
                  key={evt.id}
                  className={`p-3 rounded-xl border space-y-2 ${
                    evt.tone === 'overdue'
                      ? 'bg-red-50/70 border-red-300'
                      : 'bg-[#F8F7F2] border-[#E5E3DA]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        {evt.tone === 'overdue' ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-600 text-white">
                            {evt.badgeLabel}
                          </span>
                        ) : (
                          <Badge variant={TONE_BADGE_VARIANT[evt.tone]}>
                            {evt.badgeLabel}
                          </Badge>
                        )}
                        {evt.amountUsd !== undefined && (
                          <span className="text-xs font-display font-bold text-[#202020]">
                            ${evt.amountUsd}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-[#202020] leading-snug">
                        {evt.title}
                      </p>
                      <p className="text-[11px] text-[#737373] truncate mt-0.5">
                        {evt.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {evt.payment ? (
                      <>
                        {canMarkPaid && (
                          <Button
                            variant="primary"
                            size="sm"
                            className="h-8 px-2.5 text-xs"
                            onClick={() => onRequestMarkPaid(evt.payment!)}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Mark Paid</span>
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 px-2.5 text-xs"
                          onClick={() => onSelectPayment(evt.payment!)}
                        >
                          <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{canMarkPaid ? 'Details' : 'Receipt'}</span>
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 px-2.5 text-xs"
                        onClick={() => onSelectBooking(evt.booking)}
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Lease</span>
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Next Upcoming Deadlines */}
      {nextUpcomingEvents.length > 0 && (
        <div className="pt-3 border-t border-[#E5E3DA] space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#737373]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Next Upcoming Dates</span>
          </div>

          <ul className="space-y-1.5">
            {nextUpcomingEvents.map((evt) => (
              <li key={`next-${evt.id}`}>
                <button
                  type="button"
                  onClick={() => handleJumpToEventDate(evt.date)}
                  className="w-full text-left px-2.5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F8F7F2] border border-[#E5E3DA] hover:border-[#242424] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className={`h-2 w-2 rounded-full shrink-0 ${DOT_CLASS[evt.tone]}`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold text-[#202020] truncate">
                      {evt.title}
                    </span>
                  </span>
                  <span className="text-[11px] font-bold text-[#737373] shrink-0">
                    {formatReadableDate(evt.date)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
