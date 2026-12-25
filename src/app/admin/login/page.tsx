import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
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
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#E5DED2] bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#8C6828] text-sm font-bold text-white">
            AI
          </span>
          <h1 className="mt-4 font-display text-3xl font-semibold">AuraInvite Studio</h1>
          <p className="mt-1 text-sm text-[#5C534A]">
            Manage client invitations, themes, contrast presets &amp; translations.
          </p>
        </div>

        <LoginForm
          supabaseLive={supabaseLive}
          demoEmail={demoEmail}
          demoPassword={demoPassword}
        />

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C534A] hover:text-[#1F1A17]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to AuraInvite Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
