import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Lock,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { RoommateProfile } from '../../types';
import { Avatar, Badge, Button, ModalDialog } from '../ui';

interface ContactRoommateModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: RoommateProfile;
  compatibilityScore: number;
}

export function ContactRoommateModal({
  isOpen,
  onClose,
  profile,
  compatibilityScore,
}: ContactRoommateModalProps) {
  const [copied, setCopied] = useState(false);

  const hasTelegram =
    profile.contact.shareTelegram && Boolean(profile.contact.telegramUrl);
  const hasMessenger =
    profile.contact.shareMessenger && Boolean(profile.contact.messengerUrl);
  const hasAnyLink = hasTelegram || hasMessenger;

  const introTemplate = `Hi ${profile.fullName.split(' ')[0]}! I found your profile on RoomMate (${compatibilityScore}% compatibility). I'm looking around ${profile.preferredLocations[0]} with a similar budget—would love to connect if you're still looking for a roommate!`;

  const handleCopyIntro = async () => {
    try {
      await navigator.clipboard.writeText(introTemplate);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      title={`Connect with ${profile.fullName}`}
      subtitle="RoomMate uses consented external contact links only — no in-app messaging or private data exposure."
      maxWidthClass="max-w-lg"
      footer={
        <Button variant="primary" size="sm" onClick={onClose}>
          Close
        </Button>
      }
    >
      <div className="space-y-5">
        <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F8F7F2] border border-[#E5E3DA]">
          <Avatar
            src={profile.avatarUrl}
            alt={profile.fullName}
            fullName={profile.fullName}
            size="lg"
            verified={profile.verifiedProfile}
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-base font-display font-bold text-[#202020]">
                {profile.fullName}
              </p>
              <Badge variant="lime" brutal>
                {compatibilityScore}% Match
              </Badge>
            </div>
            <p className="text-xs text-[#737373] mt-0.5 truncate">
              {profile.universityOrOccupation}
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#A8C7FA]/25 border border-[#242424] flex items-start gap-2.5 text-xs text-[#202020]">
          <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Privacy First:</strong> Only contact channels explicitly shared
            by the profile owner appear below. External URLs are fictional demo links
            for this prototype.
          </p>
        </div>

        {hasAnyLink ? (
          <div className="space-y-3">
            {hasTelegram && profile.contact.telegramUrl && (
              <a
                href={profile.contact.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#B9E769]/35 border-2 border-[#242424] shadow-[3px_3px_0px_#242424] hover:-translate-y-0.5 transition-all"
              >
                <span className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-xl bg-[#B9E769] border-2 border-[#242424] flex items-center justify-center shrink-0">
                    <Send className="h-4 w-4 text-[#202020]" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-display font-bold text-[#202020]">
                      Message on Telegram
                    </span>
                    <span className="block text-xs text-[#737373]">
                      {profile.contact.telegramHandle ?? 'Shared Telegram link'} (Demo Link)
                    </span>
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 text-[#202020] shrink-0" aria-hidden="true" />
              </a>
            )}

            {hasMessenger && profile.contact.messengerUrl && (
              <a
                href={profile.contact.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#A8C7FA]/35 border-2 border-[#242424] shadow-[3px_3px_0px_#242424] hover:-translate-y-0.5 transition-all"
              >
                <span className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-xl bg-[#A8C7FA] border-2 border-[#242424] flex items-center justify-center shrink-0">
                    <MessageCircle className="h-4 w-4 text-[#202020]" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-display font-bold text-[#202020]">
                      Message on Facebook Messenger
                    </span>
                    <span className="block text-xs text-[#737373]">
                      {profile.contact.messengerLabel ?? profile.fullName} (Demo Link)
                    </span>
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 text-[#202020] shrink-0" aria-hidden="true" />
              </a>
            )}

            {profile.contact.contactNote && (
              <p className="text-xs text-[#737373] italic px-1">
                Note from {profile.fullName.split(' ')[0]}: &ldquo;
                {profile.contact.contactNote}&rdquo;
              </p>
            )}

            <div className="pt-2 border-t border-[#E5E3DA] space-y-2">
              <p className="text-xs font-bold text-[#202020]">
                Optional Starter Message
              </p>
              <p className="text-xs text-[#737373] p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] leading-relaxed">
                {introTemplate}
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyIntro}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied Intro Note</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Intro Note</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-[#FFD166]/25 border-2 border-[#242424] space-y-2 text-sm text-[#202020]">
            <div className="flex items-center gap-2 font-display font-bold">
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>External Contact Links Not Shared</span>
            </div>
            <p className="text-xs text-[#202020]/85 leading-relaxed">
              {profile.contact.contactNote ??
                `${profile.fullName} has chosen not to share Telegram or Facebook Messenger links publicly right now.`}
            </p>
          </div>
        )}
      </div>
    </ModalDialog>
  );
}
