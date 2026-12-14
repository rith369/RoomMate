import type { NavIconName } from '../../data/navigation';
import {
  Building2,
  CalendarCheck2,
  Compass,
  UserCircle2,
  Users,
} from 'lucide-react';

export function NavSectionIcon({
  name,
  className = 'h-4 w-4',
}: {
  name: NavIconName;
  className?: string;
}) {
  switch (name) {
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'Compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'Users':
      return <Users className={className} aria-hidden="true" />;
    case 'CalendarCheck2':
      return <CalendarCheck2 className={className} aria-hidden="true" />;
    case 'UserCircle2':
      return <UserCircle2 className={className} aria-hidden="true" />;
  }
}
