import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface AvatarProps {
  src: string;
  alt: string;
  fullName: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  verified?: boolean;
  brutal?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps['size']>, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-18 w-18 text-lg',
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Avatar({
  src,
  alt,
  fullName,
  size = 'md',
  verified = false,
  brutal = true,
}: AvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <span className="relative inline-flex shrink-0">
      {!imgFailed && src ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImgFailed(true)}
          className={`${SIZE_CLASSES[size]} rounded-full object-cover bg-[#F8F7F2] ${
            brutal ? 'border-2 border-[#242424]' : 'border border-[#E5E3DA]'
          }`}
        />
      ) : (
        <span
          aria-label={alt}
          className={`${SIZE_CLASSES[size]} rounded-full bg-[#A8C7FA] text-[#202020] font-bold flex items-center justify-center ${
            brutal ? 'border-2 border-[#242424]' : 'border border-[#E5E3DA]'
          }`}
        >
          {getInitials(fullName)}
        </span>
      )}
      {verified && (
        <span
          title="Verified RoomMate Identity"
          className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-[#B9E769] border border-[#242424] flex items-center justify-center"
        >
          <ShieldCheck className="h-2.5 w-2.5 text-[#202020]" aria-hidden="true" />
        </span>
      )}
    </span>
  );
}
