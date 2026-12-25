'use client';

import { useState, useTransition } from 'react';
import { Loader2, Lock } from 'lucide-react';
import { loginAction } from '@/app/admin/actions';

interface LoginFormProps {
  supabaseLive: boolean;
  demoEmail: string;
  demoPassword: string;
}

export function LoginForm({ supabaseLive, demoEmail, demoPassword }: LoginFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    setError(null);
    startTransition(async () => {
      const res = await loginAction(formData);
      if (res?.error) setError(res.error);
    });
  };

  return (
    <form action={handleSubmit} className="space-y-4">
      {!supabaseLive && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <p className="font-semibold">Local Demo Mode Active</p>
          <p className="mt-1">
            Supabase env vars are not set. Sign in with{' '}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">{demoEmail}</code> /{' '}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">{demoPassword}</code>.
          </p>
        </div>
      )}

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[#5C534A]">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          defaultValue={supabaseLive ? '' : demoEmail}
          className="h-11 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 text-sm outline-none focus:border-[#8C6828] focus:ring-2 focus:ring-[#8C6828]/20"
          placeholder="admin@aurainvite.app"
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-[#5C534A]">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          defaultValue={supabaseLive ? '' : demoPassword}
          className="h-11 w-full rounded-xl border border-[#DDD4C6] bg-white px-3.5 text-sm outline-none focus:border-[#8C6828] focus:ring-2 focus:ring-[#8C6828]/20"
          placeholder="••••••••"
        />
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 border border-red-200">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#8C6828] text-sm font-semibold text-white transition hover:brightness-95 disabled:opacity-60 cursor-pointer"
      >
        {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
        <span>{isPending ? 'Signing in…' : 'Sign In to Studio'}</span>
      </button>
    </form>
  );
}
