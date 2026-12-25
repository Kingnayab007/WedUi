import Link from 'next/link';
import { ArrowLeft, MailQuestion } from 'lucide-react';

export default function InvitationNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] px-6 text-center text-[#1F1A17]">
      <div className="max-w-md rounded-2xl border border-[#E6DDD0] bg-white p-10 shadow-sm">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#8C6828]/10 text-[#8C6828]">
          <MailQuestion className="h-6 w-6" />
        </span>
        <h1 className="font-display text-3xl font-semibold">Invitation Not Found</h1>
        <p className="mt-3 text-sm text-[#5C534A]">
          This invitation link may be invalid, unpublished, or removed. Please double-check the URL shared with you.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#8C6828] px-6 text-sm font-semibold text-white transition hover:brightness-95"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to AuraInvite</span>
        </Link>
      </div>
    </main>
  );
}
