'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShoppingBag,
  Star,
  Truck,
  ShieldCheck,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { productService } from '@/services/productService';
import { Product } from '@/types';
import { useCart } from '@/contexts/CartContext';
import ProductCard from '@/components/common/ProductCard';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const featuredProducts = await productService.getAll();
        setProducts(featuredProducts.slice(0, 8));
      } catch (error) {
        console.error('[Home] Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      desc: 'Complimentary delivery on orders over $500',
      gradient: 'from-amber-400 to-orange-500',
    },
    {
      icon: ShieldCheck,
      title: 'Secure Payment',
      desc: '100% encrypted and protected transactions',
      gradient: 'from-rose-400 to-pink-600',
    },
    {
      icon: Star,
      title: 'Premium Quality',
      desc: 'Hand-curated luxury pieces & craftsmanship',
      gradient: 'from-violet-400 to-indigo-600',
    },
    {
      icon: RefreshCw,
      title: 'Easy Returns',
      desc: 'Hassle-free 30-day return policy',
      gradient: 'from-emerald-400 to-teal-600',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#18122b] to-[#271033] text-white">
        {/* Ambient gradient orbs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-rose-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-violet-600/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-300 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                New Season Curated Collection
              </div>

              <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Discover Timeless{' '}
                <span className="bg-gradient-to-r from-amber-300 via-rose-400 to-violet-400 bg-clip-text text-transparent">
                  Elegance
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Indulge in our curated collection of luxury products, where
                modern sophistication meets exceptional craftsmanship.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-luxury-btn px-7 py-3.5 text-sm font-semibold hover:scale-105"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Shop Collection
                </Link>
                <a
                  href="#featured"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/15 transition-all"
                >
                  Explore More
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Hero Showcase Card */}
            <div className="relative">
              <div className="relative flex h-80 sm:h-96 items-center justify-center overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-amber-400/20 via-rose-500/20 to-violet-600/30 p-8 shadow-2xl backdrop-blur-xl">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.35),transparent_55%)]" />
                <div className="relative text-center space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">
                    Atelier Edition
                  </p>
                  <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-wide text-white">
                    LUXURY
                    <br />
                    <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-violet-300 bg-clip-text text-transparent">
                      REDEFINED
                    </span>
                  </h2>
                  <p className="text-sm text-slate-200/80">
                    Crafted for distinction. Styled for today.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="group rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-900/70 p-6 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${feat.gradient} text-white shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Products Section */}
      <section
        id="featured"
        className="relative border-t border-slate-200/70 dark:border-white/10 bg-gradient-to-b from-slate-100/80 via-white to-slate-50 dark:from-[#0f0f1a] dark:via-[#0b0b12] dark:to-[#09090f] py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-500 dark:text-amber-400">
              Curated Selection
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              Featured <span className="text-gradient-luxury">Products</span>
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Discover our handpicked selection of luxury items crafted to elevate
              your wardrobe.
            </p>
          </div>

          {loading ? (
            <LoadingSkeleton count={8} />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addItem}
                />
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/20 bg-white/80 dark:bg-white/5 px-8 py-3.5 text-sm font-semibold text-slate-900 dark:text-white hover:border-rose-500 dark:hover:border-amber-400 hover:shadow-lg transition-all"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
