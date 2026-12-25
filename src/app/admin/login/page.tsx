import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { LoginForm } from '@/components/admin/LoginForm';

export const metadata = {
  title: 'Admin Login',
};

export default function AdminLoginPage() {
  const supabaseLive = isSupabaseConfigured();
  const demoEmail = process.env.ADMIN_DEMO_EMAIL || 'admin@aurainvite.app';
  const demoPassword = process.env.ADMIN_DEMO_PASSWORD || 'aurainvite-demo';

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center px-4 py-10 sm:px-6">
      <div className="grid w-full overflow-hidden rounded-3xl border border-[#E5DED2] bg-white shadow-[0_24px_65px_rgba(31,26,23,0.1)] md:grid-cols-2">
        {/* Left Editorial Brand Column */}
        <div className="hidden flex-col justify-between bg-[#2B0A10] p-10 text-[#F9EEDB] md:flex">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E0B85C]/40 bg-white/5 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F0D08A]">
              <Sparkles className="h-3 w-3" />
              Atelier Workspace
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-[#FFF5DC]">
              Manage every celebration from one calm studio.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#DFC7A7]">
              Design multi-event itineraries, customize any of 108 templates, monitor WCAG contrast ratios live, and export guest RSVPs in one click.
            </p>
          </div>

          <ul className="mt-10 space-y-3 text-xs text-[#EED9B3]">
            {[
              'Real-time mobile & desktop split preview',
              'English, हिन्दी & বাংলা side-by-side copy editor',
              'Built-in RSVP dashboard with CSV export',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E0B85C]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Sign-In Card */}
        <div className="flex flex-col justify-center p-8 sm:p-10">
          <div className="mb-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A13B]/60 bg-[#5C111E] text-xs font-bold text-[#F8E29E]">
              AI
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-[#1F1A17]">
              Sign in to Studio
            </h2>
            <p className="mt-1 text-sm text-[#5C534A]">
              Enter your credentials to manage invitations &amp; RSVPs.
            </p>
          </div>

          <LoginForm
            supabaseLive={supabaseLive}
            demoEmail={demoEmail}
            demoPassword={demoPassword}
          />

          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C534A] hover:text-[#1F1A17]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to AuraInvite Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
