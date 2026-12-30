'use client';

import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { useCart } from './CartContext';

interface AddToCartButtonProps {
  id: string;
  name: string;
  tier: string;
  price?: number;
  image?: string;
  href: string;
  className?: string;
}

export function AddToCartButton({
  id,
  name,
  tier,
  price,
  image,
  href,
  className = '',
}: AddToCartButtonProps) {
  const { addItem, hasItem, setIsOpen } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const inCart = hasItem(id);

  const handleClick = () => {
    addItem({ id, name, tier, price, image, href });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
    setIsOpen(true);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold transition cursor-pointer ${
        inCart || justAdded
          ? 'bg-[#2A4365] text-[#FAF8F4] hover:bg-[#1B3252]'
          : 'bg-[#0E1E3A] text-[#F2DC9B] hover:bg-[#091428]'
      } ${className}`}
    >
      {inCart || justAdded ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#D4A64B]" />
          <span>{justAdded ? 'Added' : 'In Cart'}</span>
        </>
      ) : (
        <>
          <ShoppingBag className="h-3.5 w-3.5 text-[#D4A64B]" />
          <span>Add to Cart</span>
        </>
      )}
    </button>
  );
}
