'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from './CartContext';

export function CartDrawer() {
  const {
    items,
    totalCount,
    pricedSubtotal,
    hasUnpriced,
    isOpen,
    setIsOpen,
    updateQty,
    removeItem,
    clearCart,
  } = useCart();

  const [coupleNote, setCoupleNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, setIsOpen]);

  const orderSummary = [
    'Hi AuraInvite! I would like to order these digital invitation designs:',
    ...items.map(
      (i) =>
        `• ${i.name} (${i.tier}) × ${i.qty} — ${
          i.price !== undefined
            ? `₹${(i.price * i.qty).toLocaleString('en-IN')}`
            : 'Price on request'
        }`
    ),
    pricedSubtotal > 0
      ? `Estimated subtotal: ₹${pricedSubtotal.toLocaleString('en-IN')}${
          hasUnpriced ? ' + custom quote items' : ''
        }`
      : 'Please share pricing for the selected designs.',
    coupleNote.trim() ? `Notes: ${coupleNote.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const phone = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');
  const waHref = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(orderSummary)}`
    : null;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-50 bg-[#1B0910]/55 backdrop-blur-xs transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Slide-over Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your selected designs cart"
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[#D4A64B]/45 bg-[#FAF8F4] text-[#152238] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DFD9CC] bg-[#0E1E3A] px-5 py-4 text-[#FAF8F4]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4.5 w-4.5 text-[#D4A64B]" />
            <h2 className="font-display text-xl font-semibold">
              Your Selection ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close cart"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#FAF6F0] hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D8A84E]/45 bg-white text-[#8C6828]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 font-display text-2xl font-semibold text-[#1F1A17]">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#5C534A]">
                Tap <strong>Add to Cart</strong> on any wedding design to save it here and request a quote or order via WhatsApp.
              </p>
              <Link
                href="/collections"
                onClick={() => setIsOpen(false)}
                className="mt-5 inline-flex min-h-[42px] items-center rounded-full bg-[#0E1E3A] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#F2DC9B]"
              >
                Browse Designs
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-[#E5DDD0] bg-white p-3 shadow-xs"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#0E1E3A]">
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-lg font-bold text-[#E8C568]">
                        {item.name.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="truncate font-display text-lg font-semibold leading-tight text-[#1F1A17] hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C6828]">
                          {item.tier}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-lg p-1.5 text-[#8F3B3B] hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-full border border-[#DDD4C6] bg-[#FAF6F0]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center hover:bg-white rounded-l-full cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center hover:bg-white rounded-r-full cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <p className="text-xs font-bold tabular-nums text-[#0E1E3A]">
                        {item.price !== undefined
                          ? `₹${(item.price * item.qty).toLocaleString('en-IN')}`
                          : 'Price on request'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <label className="mb-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#8C6828]">
                  Couple Names / Event Date / Notes (optional)
                </label>
                <textarea
                  rows={2}
                  value={coupleNote}
                  onChange={(e) => setCoupleNote(e.target.value)}
                  placeholder="e.g. Riya & Arjun · 14 Feb 2027 · Need Hindi + English"
                  className="w-full rounded-xl border border-[#DDD4C6] bg-white p-2.5 text-xs outline-none focus:border-[#3A0A18]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && (
          <div className="space-y-3 border-t border-[#E5DDD0] bg-white px-5 py-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold text-[#5C534A]">
                {hasUnpriced ? 'Priced items subtotal' : 'Total estimate'}
              </span>
              <span className="font-display text-2xl font-bold tabular-nums text-[#0E1E3A]">
                {pricedSubtotal > 0
                  ? `₹${pricedSubtotal.toLocaleString('en-IN')}`
                  : 'On request'}
              </span>
            </div>
            {hasUnpriced && (
              <p className="text-[11px] text-[#8A6518]">
                Includes items marked &ldquo;Price on request&rdquo; — final quote confirmed on WhatsApp.
              </p>
            )}

            <div className="flex gap-2">
              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#1B3252] px-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F4] transition hover:bg-[#0E1E3A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4A64B]" />
                  Order on WhatsApp
                </a>
              ) : (
                <button
                  type="button"
                  onClick={copySummary}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0E1E3A] px-4 text-xs font-bold uppercase tracking-[0.14em] text-[#F2DC9B] cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Summary Copied!' : 'Copy Order Summary'}
                </button>
              )}
              <button
                type="button"
                onClick={clearCart}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#DDD4C6] px-4 text-xs font-semibold text-[#5C534A] hover:bg-[#F4EFE7] cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
