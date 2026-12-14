import type { ReactNode } from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import { RoomMateLogo } from '../../assets/brand/RoomMateLogo';
import { Badge, Card } from '../ui';

interface AuthSplitLayoutProps {
  children: ReactNode;
}

export function AuthSplitLayout({ children }: AuthSplitLayoutProps) {
  return (
    <div className="min-h-dvh bg-[#F8F7F2] text-[#202020] flex flex-col">
      <header className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2 flex items-center justify-between gap-4">
        <RoomMateLogo />
        <Badge variant="highlight" brutal>
          Cambodia Housing Prototype
        </Badge>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Brand & Lifestyle Visual Column */}
        <section className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <Badge variant="lime" brutal>
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Phnom Penh &amp; Cambodian University Districts
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-display font-bold tracking-tight text-[#202020] leading-[1.12]">
              Find your next room &amp; compatible roommate in Cambodia.
            </h1>
            <p className="text-base text-[#737373] max-w-xl leading-relaxed">
              Built for university students and young professionals across Toul Kork,
              BKK1, Sen Sok, and Russian Market &mdash; with transparent USD rent,
              lifestyle matching, and lease tracking.
            </p>
          </div>

          <Card variant="featured" padding="none" className="overflow-hidden">
            <div className="relative aspect-[4/3] w-full bg-[#E5E3DA]">
              <img
                src="/images/lifestyle/login-hero-apartment.jpg"
                alt="Sunlit modern studio apartment interior in Phnom Penh with teak study desk and balcony"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                <Badge variant="lime" brutal>
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified Listings
                </Badge>
                <Badge variant="highlight" brutal>
                  From $135 USD/mo
                </Badge>
              </div>
            </div>
            <div className="p-4 sm:p-5 bg-[#FFFFFF] border-t-2 border-[#242424] flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-display font-bold text-[#202020]">
                  Toul Kork &middot; BKK1 &middot; Tuol Tom Poung
                </p>
                <p className="text-xs text-[#737373]">
                  Pre-loaded demo includes saved rooms, roommate preferences &amp; bookings
                </p>
              </div>
              <Badge variant="blue">OpenStreetMap Ready</Badge>
            </div>
          </Card>
        </section>

        {/* Right Auth Card Column */}
        <section className="lg:col-span-6">{children}</section>
      </main>
    </div>
  );
}
