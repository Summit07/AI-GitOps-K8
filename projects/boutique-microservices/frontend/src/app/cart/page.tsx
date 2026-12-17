'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

const formatPrice = (value: number | string) => {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return isNaN(num) || !isFinite(num) ? '0.00' : num.toFixed(2);
};

export default function CartPage() {
  const { items, total, removeItem, updateQuantity, clearCart } = useCart();
  const router = useRouter();
  const [removedToast, setRemovedToast] = useState<string | null>(null);

  const handleQuantityChange = (productId: string, delta: number) => {
    const item = items.find((i) => i.id === productId);
    if (!item) return;
    const stock = item.inventory_quantity ?? item.inventory ?? 99;
    const next = item.quantity + delta;
    if (next >= 1 && next <= stock) {
      updateQuantity(productId, next);
    }
  };

  const handleRemove = (productId: string, name: string) => {
    removeItem(productId);
    setRemovedToast(name);
    setTimeout(() => setRemovedToast(null), 3000);
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400/20 via-rose-500/20 to-violet-600/20 text-rose-500 dark:text-amber-300">
          <ShoppingBag className="h-10 w-10" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
          Your Cart is Empty
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Looks like you haven&apos;t added any luxury pieces to your cart yet.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-luxury-btn px-8 py-3.5 text-sm font-semibold"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  const subtotal = total;
  const shipping = subtotal > 500 ? 0 : 15;
  const tax = subtotal * 0.08;
  const finalTotal = subtotal + shipping + tax;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
          Shopping <span className="text-gradient-luxury">Cart</span>
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {items.length} {items.length === 1 ? 'Item' : 'Items'} in your cart
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Items */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 divide-y divide-slate-100 dark:divide-white/10 shadow-sm">
            {items.map((item) => {
              const price =
                typeof item.price === 'string'
                  ? parseFloat(item.price)
                  : item.price;
              const stock = item.inventory_quantity ?? item.inventory ?? 99;
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <img
                    src={item.imageUrl || '/product-images/placeholder.jpg'}
                    alt={item.name}
                    className="h-24 w-24 rounded-2xl object-cover shrink-0 bg-slate-100 dark:bg-slate-800"
                  />

                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.id}`}
                      className="font-serif text-lg font-semibold text-slate-900 dark:text-white hover:text-rose-500 dark:hover:text-amber-300 truncate block"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs capitalize text-slate-500 dark:text-slate-400">
                      {item.category}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-gradient-luxury">
                      ${formatPrice(price)} each
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(item.id, -1)}
                      disabled={item.quantity <= 1}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-white disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[1.75rem] text-center font-semibold text-slate-900 dark:text-white">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(item.id, 1)}
                      disabled={item.quantity >= stock}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-white disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 min-w-[110px]">
                    <span className="font-bold text-slate-900 dark:text-white">
                      ${formatPrice(price * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id, item.name)}
                      aria-label={`Remove ${item.name}`}
                      className="rounded-full p-2 text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/products"
              className="rounded-full border border-slate-300 dark:border-white/20 px-6 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            >
              Continue Shopping
            </Link>
            <button
              type="button"
              onClick={clearCart}
              className="rounded-full border border-rose-300 dark:border-rose-500/30 px-6 py-2.5 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 p-6 shadow-sm space-y-5">
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-amber-500" />
                  Shipping
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-amber-600 dark:text-amber-300">
                  Add ${(500 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Estimated Tax (8%)</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  ${tax.toFixed(2)}
                </span>
              </div>

              <div className="border-t border-slate-200 dark:border-white/10 pt-3 flex justify-between items-baseline">
                <span className="text-base font-bold text-slate-900 dark:text-white">
                  Total
                </span>
                <span className="text-2xl font-bold text-gradient-luxury">
                  ${finalTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => router.push('/orders')}
              className="w-full rounded-xl bg-gradient-luxury-btn py-3.5 text-sm font-semibold"
            >
              Proceed to Checkout
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Secure Checkout Process
            </div>
          </div>
        </div>
      </div>

      {removedToast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-full bg-slate-900 dark:bg-white px-5 py-3 text-sm font-semibold text-white dark:text-slate-900 shadow-xl">
          <Check className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
          {removedToast} removed from cart
        </div>
      )}
    </div>
  );
}
