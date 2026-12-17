import React from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-[#09090f]/80 backdrop-blur-xl">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-rose-500/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 via-rose-500 to-violet-600 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Atelier <span className="text-gradient-luxury">Boutique</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600 dark:text-slate-400">
            <Link href="/" className="hover:text-rose-500 dark:hover:text-amber-300 transition-colors">
              Home
            </Link>
            <Link href="/products" className="hover:text-rose-500 dark:hover:text-amber-300 transition-colors">
              Collection
            </Link>
            <Link href="/cart" className="hover:text-rose-500 dark:hover:text-amber-300 transition-colors">
              Cart
            </Link>
            <Link href="/orders" className="hover:text-rose-500 dark:hover:text-amber-300 transition-colors">
              Orders
            </Link>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} Atelier Boutique. Crafted with timeless elegance.
          </p>
        </div>
      </div>
    </footer>
  );
}
