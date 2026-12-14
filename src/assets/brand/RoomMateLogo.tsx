import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface RoomMateLogoProps {
  to?: string;
  showTag?: boolean;
  size?: 'sm' | 'md';
}

export function RoomMateLogo({ to, showTag = true, size = 'md' }: RoomMateLogoProps) {
  const iconBoxSize = size === 'sm' ? 'h-9 w-9 rounded-xl' : 'h-10 w-10 rounded-xl';
  const titleSize = size === 'sm' ? 'text-lg' : 'text-xl';

  const content: ReactNode = (
    <span className="inline-flex items-center gap-2.5 group">
      <span
        className={`${iconBoxSize} bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5`}
        aria-hidden="true"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3.5 10.5L12 3.5L20.5 10.5V19.5C20.5 20.0523 20.0523 20.5 19.5 20.5H4.5C3.94772 20.5 3.5 20.0523 3.5 19.5V10.5Z"
            fill="#FFFFFF"
            stroke="#242424"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="9.25" cy="12.25" r="1.75" fill="#A8C7FA" stroke="#242424" strokeWidth="1.5" />
          <circle cx="14.75" cy="12.25" r="1.75" fill="#FFD166" stroke="#242424" strokeWidth="1.5" />
          <path
            d="M7.25 17.5C7.25 15.9812 8.48122 14.75 10 14.75H14C15.5188 14.75 16.75 15.9812 16.75 17.5"
            stroke="#242424"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex items-center gap-1.5">
        <span className={`${titleSize} font-display font-bold tracking-tight text-[#202020]`}>
          RoomMate
        </span>
        {showTag && (
          <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#FFD166] text-[#202020] border border-[#242424] rounded-md leading-none">
            KH
          </span>
        )}
      </span>
    </span>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="inline-flex items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#242424]"
        aria-label="RoomMate home"
      >
        {content}
      </Link>
    );
  }

  return content;
}
