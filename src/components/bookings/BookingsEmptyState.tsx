import { CalendarCheck2, History, Receipt, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../ui';

interface BookingsEmptyStateProps {
  variant: 'upcoming' | 'payments' | 'history';
  isFiltered?: boolean;
  onResetFilters?: () => void;
  onSwitchTab?: (tab: 'upcoming' | 'payments' | 'history') => void;
}

const EMPTY_CONFIG = {
  upcoming: {
    Icon: CalendarCheck2,
    accentBg: 'bg-[#B9E769]',
    title: 'No upcoming bookings yet',
    description:
      'You currently have no confirmed leases or pending room requests. Browse verified student rooms and apartments in Phnom Penh to submit a demo booking request.',
  },
  payments: {
    Icon: Receipt,
    accentBg: 'bg-[#A8C7FA]',
    title: 'No payment records found',
    description:
      'Rental deposits, monthly invoices, and utility charges connected to your bookings will appear here once a reservation is created.',
  },
  history: {
    Icon: History,
    accentBg: 'bg-[#FFD166]',
    title: 'No booking history yet',
    description:
      'Completed stays, cancelled reservations, and declined requests will be archived here for your reference.',
  },
};

export function BookingsEmptyState({
  variant,
  isFiltered = false,
  onResetFilters,
  onSwitchTab,
}: BookingsEmptyStateProps) {
  const navigate = useNavigate();
  const config = EMPTY_CONFIG[variant];
  const Icon = isFiltered ? Search : config.Icon;

  return (
    <Card
      variant="clean"
      padding="lg"
      className="text-center flex flex-col items-center max-w-xl mx-auto my-4"
    >
      <div
        className={`h-14 w-14 rounded-2xl border-2 border-[#242424] shadow-[3px_3px_0px_#242424] flex items-center justify-center mb-4 ${
          isFiltered ? 'bg-[#F8F7F2]' : config.accentBg
        }`}
      >
        <Icon className="h-7 w-7 text-[#202020]" aria-hidden="true" />
      </div>

      <h3 className="text-xl font-display font-bold text-[#202020]">
        {isFiltered ? 'No matching records for these filters' : config.title}
      </h3>
      <p className="text-sm text-[#737373] mt-2 max-w-md leading-relaxed">
        {isFiltered
          ? 'Try clearing or broadening your search query, status filter, or date selection to see all saved records.'
          : config.description}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
        {isFiltered && onResetFilters && (
          <Button variant="secondary" size="sm" onClick={onResetFilters}>
            Clear All Filters
          </Button>
        )}
        <Button
          variant="primary"
          size="sm"
          onClick={() => navigate('/find-room')}
        >
          Find a Room
        </Button>
        {!isFiltered && variant === 'upcoming' && onSwitchTab && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onSwitchTab('history')}
          >
            View Booking History
          </Button>
        )}
      </div>
    </Card>
  );
}
