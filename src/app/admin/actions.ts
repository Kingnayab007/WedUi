'use server';

import { requireAdmin } from '@/lib/auth';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  invitationFormSchema,
  type InvitationFormValues,
  type InvitationStatus,
} from '@/types/invitation';
import { enforceTierLimits } from '@/lib/catalog/tiers';
import {
  deleteInvitation,
  duplicateInvitation,
  isSlugAvailable,
  saveInvitation,
  updateInvitationStatus,
} from '@/lib/data/repository';
import { DEMO_SESSION_COOKIE, isSupabaseConfigured } from '@/lib/supabase/config';
import { createClient as createSupabaseServerClient } from '@/lib/supabase/server';

export async function loginAction(formData: FormData): Promise<{ error?: string }> {
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return { error: error.message };
    }
    redirect('/admin');
  }

  // Local Demo Mode authentication
  const expectedEmail = process.env.ADMIN_DEMO_EMAIL || 'admin@aurainvite.app';
  const expectedPassword = process.env.ADMIN_DEMO_PASSWORD || 'aurainvite-demo';
  if (email !== expectedEmail || password !== expectedPassword) {
    return {
      error: `Demo credentials: ${expectedEmail} / ${expectedPassword}`,
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(DEMO_SESSION_COOKIE, '1', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect('/admin');
}

export async function logoutAction(): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  } else {
    const cookieStore = await cookies();
    cookieStore.delete(DEMO_SESSION_COOKIE);
  }
  redirect('/admin/login');
}

export async function checkSlugAction(
  slug: string,
  excludeId?: string
): Promise<{ available: boolean }> {
  await requireAdmin();
  const available = await isSlugAvailable(slug, excludeId);
  return { available };
}

export async function saveInvitationAction(
  values: InvitationFormValues
): Promise<{ ok: boolean; id?: string; slug?: string; error?: string }> {
  await requireAdmin();
  const parsed = invitationFormSchema.safeParse(values);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      ok: false,
      error: firstIssue ? `${firstIssue.path.join('.')}: ${firstIssue.message}` : 'Invalid input',
    };
  }

  const tierError = enforceTierLimits({
    tier: parsed.data.tier,
    supported_locales: parsed.data.supported_locales,
    events: parsed.data.events,
    custom_domain: parsed.data.custom_domain,
  });
  if (tierError) {
    return { ok: false, error: tierError };
  }

  const available = await isSlugAvailable(parsed.data.slug, parsed.data.id);
  if (!available) {
    return { ok: false, error: `The slug "${parsed.data.slug}" is already taken.` };
  }

  try {
    const saved = await saveInvitation(parsed.data);
    revalidatePath('/');
    revalidatePath('/admin');
    revalidatePath(`/${saved.slug}`);
    revalidatePath(`/admin/invitations/${saved.id}/edit`);
    return { ok: true, id: saved.id, slug: saved.slug };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to save invitation',
    };
  }
}

export async function updateStatusAction(
  id: string,
  status: InvitationStatus
): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  try {
    const updated = await updateInvitationStatus(id, status);
    if (!updated) return { ok: false, error: 'Invitation not found' };
    revalidatePath('/');
    revalidatePath('/admin');
    revalidatePath(`/${updated.slug}`);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed to update status' };
  }
}

export async function duplicateInvitationAction(
  id: string
): Promise<{ ok: boolean; newId?: string; error?: string }> {
  await requireAdmin();
  try {
    const copy = await duplicateInvitation(id);
    if (!copy) return { ok: false, error: 'Source invitation not found' };
    revalidatePath('/admin');
    return { ok: true, newId: copy.id };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed to duplicate' };
  }
}

export async function deleteInvitationAction(
  id: string
): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  try {
    await deleteInvitation(id);
    revalidatePath('/');
    revalidatePath('/admin');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed to delete' };
  }
}
