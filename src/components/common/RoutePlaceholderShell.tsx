import { ArrowRight, CheckCircle2, Database, SlidersHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MAIN_NAV_ITEMS, type NavSectionItem } from '../../data/navigation';
import { useAuth } from '../../hooks/useAuth';
import { NavSectionIcon } from '../navigation/NavSectionIcon';
import { Badge, Button, Card } from '../ui';

interface RoutePlaceholderShellProps {
  section: NavSectionItem;
  dataReadyLabel: string;
  dataHighlights: string[];
  onInspectDemoData?: () => void;
}

export function RoutePlaceholderShell({
  section,
  dataReadyLabel,
  dataHighlights,
  onInspectDemoData,
}: RoutePlaceholderShellProps) {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const currentIndex = MAIN_NAV_ITEMS.findIndex((i) => i.id === section.id);
  const nextSection =
    MAIN_NAV_ITEMS[(currentIndex + 1) % MAIN_NAV_ITEMS.length];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <Card variant="clean" padding="lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="lime" brutal>
                Section {section.stepNumber} of {MAIN_NAV_ITEMS.length}
              </Badge>
              <Badge variant="blue">Route Active &amp; Ready</Badge>
            </div>

            <div className="flex items-center gap-3">
              <span className="h-12 w-12 rounded-2xl bg-[#B9E769] border-2 border-[#242424] shadow-[3px_3px_0px_#242424] flex items-center justify-center shrink-0">
                <NavSectionIcon name={section.iconName} className="h-6 w-6 text-[#202020]" />
              </span>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#202020] tracking-tight">
                {section.label}
              </h1>
            </div>

            <p className="text-sm sm:text-base text-[#737373] leading-relaxed">
              {section.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              variant="outline"
              size="md"
              onClick={() => navigate('/questionnaire')}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Edit Preferences
            </Button>
            {onInspectDemoData && (
              <Button
                variant="highlight"
                size="md"
                onClick={onInspectDemoData}
              >
                <Database className="h-4 w-4" aria-hidden="true" />
                Inspect Demo Data
              </Button>
            )}
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate(nextSection.path)}
            >
              <span>Next: {nextSection.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Pre-Populated LocalStorage State Strip */}
      <Card variant="featured" padding="md" className="bg-[#FFFFFF]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#E5E3DA]">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#737373]">
              Pre-Populated LocalStorage Context ({currentUser.fullName})
            </p>
            <h2 className="text-lg font-display font-bold text-[#202020] mt-0.5">
              {dataReadyLabel}
            </h2>
          </div>
          <Badge variant="neutral">80/20 Soft Neobrutalism Shell</Badge>
        </div>

        <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          {dataHighlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] text-sm text-[#202020]"
            >
              <CheckCircle2
                className="h-4 w-4 text-[#202020] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
