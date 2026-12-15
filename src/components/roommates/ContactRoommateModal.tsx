import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Handshake,
  Lock,
  MessageCircle,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type { MutualMatchStatus, RoommateProfile } from '../../types';
import { Avatar, Badge, Button, ModalDialog } from '../ui';

interface ContactRoommateModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: RoommateProfile;
  compatibilityScore: number;
  matchStatus: MutualMatchStatus;
  onAgreeToMatch: () => void;
  onSimulateCandidateAgree: () => void;
  onWithdrawMatch: () => void;
}

export function ContactRoommateModal({
  isOpen,
  onClose,
  profile,
  compatibilityScore,
  matchStatus,
  onAgreeToMatch,
  onSimulateCandidateAgree,
  onWithdrawMatch,
}: ContactRoommateModalProps) {
  const [copied, setCopied] = useState(false);

  const firstName = profile.fullName.split(' ')[0];
  const isMutualMatch = matchStatus === 'mutual_match';
  const hasTelegram =
    isMutualMatch &&
    profile.contact.shareTelegram &&
    Boolean(profile.contact.telegramUrl);
  const hasMessenger =
    isMutualMatch &&
    profile.contact.shareMessenger &&
    Boolean(profile.contact.messengerUrl);

  const introTemplate = `Hi ${firstName}! We mutually matched on Roomly (${compatibilityScore}% compatibility). I'm looking around ${profile.preferredLocations[0]} with a similar budget—would love to connect if you're still looking for a roommate!`;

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
      title={
        isMutualMatch
          ? `Connected with ${profile.fullName}`
          : `Match Consent: ${profile.fullName}`
      }
      subtitle="Safety gate: social media links only unlock when both roommates agree to match."
      maxWidthClass="max-w-lg"
      footer={
        <Button variant="outline" size="sm" onClick={onClose}>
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
            <strong>Mutual-Consent Safety Gate:</strong> For your safety,
            Roomly hides social media handles until both users confirm they
            agree to match.
          </p>
        </div>

        <div role="status" aria-live="polite" className="space-y-3">
          {matchStatus === 'unmatched' && (
            <div className="p-4 rounded-2xl bg-[#F8F7F2] border-2 border-[#242424] space-y-3">
              <div className="flex items-center gap-2 font-display font-bold text-sm text-[#202020]">
                <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Social Links Locked (0/2 Agreed)</span>
              </div>
              <p className="text-xs text-[#737373] leading-relaxed">
                Click below to agree to match with {firstName}. Their Telegram or
                Messenger link will appear as soon as {firstName} agrees too.
              </p>
              <Button
                type="button"
                variant="primary"
                size="md"
                fullWidth
                onClick={onAgreeToMatch}
              >
                <Handshake className="h-4 w-4" aria-hidden="true" />
                <span>Agree to Match with {firstName}</span>
              </Button>
            </div>
          )}

          {matchStatus === 'incoming_request' && (
            <div className="p-4 rounded-2xl bg-[#FFD166]/35 border-2 border-[#242424] space-y-3">
              <div className="flex items-center gap-2 font-display font-bold text-sm text-[#202020]">
                <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{firstName} Already Agreed to Match (1/2)</span>
              </div>
              <p className="text-xs text-[#202020]/85 leading-relaxed">
                Confirm your agreement to complete the mutual match and directly
                unlock {firstName}&apos;s social media links.
              </p>
              <Button
                type="button"
                variant="primary"
                size="md"
                fullWidth
                onClick={onAgreeToMatch}
              >
                <Handshake className="h-4 w-4" aria-hidden="true" />
                <span>Agree &amp; Unlock Social Links</span>
              </Button>
            </div>
          )}

          {matchStatus === 'request_sent' && (
            <div className="p-4 rounded-2xl bg-[#A8C7FA]/25 border-2 border-[#242424] space-y-3">
              <div className="flex items-center gap-2 font-display font-bold text-sm text-[#202020]">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Match Request Sent &mdash; Waiting on {firstName} (1/2)</span>
              </div>
              <p className="text-xs text-[#202020]/85 leading-relaxed">
                You have agreed to match. Social links stay hidden until{' '}
                {firstName} accepts your request.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <Button
                  type="button"
                  variant="highlight"
                  size="sm"
                  className="flex-1"
                  onClick={onSimulateCandidateAgree}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Simulate {firstName} Agrees</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onWithdrawMatch}
                >
                  Cancel Request
                </Button>
              </div>
            </div>
          )}

          {isMutualMatch && (
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[#B9E769]/35 border-2 border-[#242424] text-xs font-bold text-[#202020] flex items-center gap-2">
                <Handshake className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Mutual Match (2/2 Agreed) &mdash; Direct Links Unlocked</span>
              </div>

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
                  Note from {firstName}: &ldquo;{profile.contact.contactNote}&rdquo;
                </p>
              )}

              <div className="pt-2 border-t border-[#E5E3DA] space-y-2">
                <p className="text-xs font-bold text-[#202020]">
                  Optional Starter Message
                </p>
                <p className="text-xs text-[#737373] p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] leading-relaxed">
                  {introTemplate}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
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
                  <button
                    type="button"
                    onClick={onWithdrawMatch}
                    className="text-xs font-semibold text-[#737373] underline underline-offset-4 hover:text-[#202020] cursor-pointer"
                  >
                    Withdraw Match
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalDialog>
  );
}
