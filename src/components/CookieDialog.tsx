import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface CookieDialogProps {
  isOpen: boolean;
  optionalCookies: boolean;
  onAccept: () => void;
  onReject: () => void;
  onClose: () => void;
}

export const CookieDialog: React.FC<CookieDialogProps> = ({
  isOpen,
  optionalCookies,
  onAccept,
  onReject,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#24171A]/40 transition-opacity"
      />

      <section
        id="cookie-box"
        role="dialog"
        aria-modal="true"
        aria-label="Cookie preferences"
        className="relative z-10 w-full max-w-lg rounded-xl bg-[#FFFCF7] border border-[#E9DDCF] p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-[#590D22]">
            Cookie preferences
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cookie preferences"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#665559] hover:text-[#590D22] hover:bg-[#E9DDCF]/50 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#24171A]/85">
          This demo does not run analytics or tracking. Optional cookies are off by default; these
          controls only change the visible preference for this preview. Nothing is sent or stored.
        </p>

        <p id="cookie-state" className="mt-3 text-sm font-medium text-[#590D22]">
          Optional cookies: {optionalCookies ? 'on' : 'off'}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            id="cookies-reject"
            type="button"
            onClick={onReject}
            className="px-4 py-2 rounded-lg text-sm font-medium border border-[#590D22] text-[#590D22] hover:bg-[#E9DDCF]/50 transition-colors"
          >
            Reject optional cookies
          </button>
          <button
            id="cookies-accept"
            type="button"
            onClick={onAccept}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-[#590D22] text-[#FFFCF7] hover:bg-[#440819] transition-colors"
          >
            Accept optional cookies
          </button>
        </div>
      </section>
    </div>
  );
};
