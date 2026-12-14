import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function ModalDialog({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-2xl',
  children,
  footer,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = '';
      if (isOpen) {
        onClose();
      }
    };

    dialog.addEventListener('close', handleNativeClose);
    return () => {
      dialog.removeEventListener('close', handleNativeClose);
    };
  }, [isOpen, onClose]);

  // Fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      className={`m-auto w-[calc(100vw-2rem)] ${maxWidthClass} rounded-2xl bg-[#FFFFFF] text-[#202020] border-2 border-[#242424] shadow-[6px_6px_0px_#242424] p-0 open:flex open:flex-col max-h-[88dvh]`}
    >
      <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#E5E3DA] bg-[#F8F7F2] rounded-t-2xl">
        <div>
          <h1 id={titleId} className="text-lg sm:text-xl font-display font-bold text-[#202020]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-[#737373] mt-0.5">{subtitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close dialog"
          className="h-9 w-9 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#FFD166] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
        >
          <X className="h-4 w-4 text-[#202020]" aria-hidden="true" />
        </button>
      </div>

      <div className="p-6 overflow-y-auto flex-1">{children}</div>

      {footer && (
        <div className="px-6 py-4 border-t border-[#E5E3DA] bg-[#F8F7F2] rounded-b-2xl flex flex-wrap items-center justify-end gap-3">
          {footer}
        </div>
      )}
    </dialog>
  );
}
