'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Plus,
  Minus,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RefreshCw,
  Star,
  Heart,
  ChevronRight,
  Check,
} from 'lucide-react';
import { productService } from '@/services/productService';
import { Product } from '@/types';
import { useCart } from '@/contexts/CartContext';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';

const formatPrice = (value: number | string | undefined) => {
  const num = typeof value === 'string' ? parseFloat(value) : value ?? 0;
  return isNaN(num) || !isFinite(num) ? '0.00' : num.toFixed(2);
};

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addedToast, setAddedToast] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const { addItem } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;
      try {
        const productData = await productService.getById(id);
        setProduct(productData);
      } catch (error) {
        console.error('Error loading product:', error);
        router.push('/products');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id, router]);

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setAddedToast(true);
    setQuantity(1);
    setTimeout(() => setAddedToast(false), 3000);
  };

  const handleQuantityChange = (delta: number) => {
    if (!product) return;
    const stock = product.inventory_quantity ?? product.inventory ?? 0;
    const next = quantity + delta;
    if (next >= 1 && next <= stock) {
      setQuantity(next);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <LoadingSkeleton variant="detail" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
          Product not found
        </h1>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center rounded-full bg-gradient-luxury-btn px-6 py-3 text-sm font-semibold"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  const stock = product.inventory_quantity ?? product.inventory ?? 0;
  const tabs = ['Description', 'Details', 'Reviews', 'Shipping'];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-rose-500 dark:hover:text-amber-300">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link
          href="/products"
          className="hover:text-rose-500 dark:hover:text-amber-300"
        >
          Products
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="truncate font-medium text-slate-900 dark:text-white">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Product Image */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-900/70 p-3 shadow-lg">
          <img
            src={product.imageUrl || '/product-images/placeholder.jpg'}
            alt={product.name}
            className="h-[460px] sm:h-[560px] w-full rounded-2xl object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-slate-200 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs font-medium capitalize text-slate-700 dark:text-slate-300">
                {product.category}
              </span>
              {product.isNew && (
                <span className="rounded-full bg-gradient-to-r from-amber-400 to-rose-500 px-3 py-1 text-xs font-bold uppercase text-white">
                  New
                </span>
              )}
              {stock <= 5 && stock > 0 && (
                <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-300">
                  Only {stock} left!
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              {product.name}
            </h1>

            {product.rating && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < product.rating!
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  ({product.reviewCount || 0} reviews)
                </span>
              </div>
            )}

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gradient-luxury">
                ${formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-lg text-slate-400 line-through">
                  ${formatPrice(product.originalPrice)}
                </span>
              )}
              {product.discountPercentage && product.discountPercentage > 0 && (
                <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-xs font-bold text-white">
                  -{product.discountPercentage}%
                </span>
              )}
            </div>

            <p className="leading-relaxed text-slate-600 dark:text-slate-300">
              {product.description}
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3">
                <Truck className="h-4 w-4 text-amber-500 shrink-0" />
                <span>Free over $500</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3">
                <RefreshCw className="h-4 w-4 text-rose-500 shrink-0" />
                <span>30-day returns</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3">
                <ShieldCheck className="h-4 w-4 text-violet-500 shrink-0" />
                <span>Secure pay</span>
              </div>
            </div>
          </div>

          {/* Purchase Controls */}
          <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 p-6 shadow-sm space-y-4">
            {stock === 0 ? (
              <p className="text-lg font-semibold text-rose-600 dark:text-rose-400">
                Out of Stock
              </p>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Quantity
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-white disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[2rem] text-center text-base font-semibold text-slate-900 dark:text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= stock}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-white disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {stock} available
                </span>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={stock === 0}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-luxury-btn py-3.5 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="h-4 w-4" />
                {stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button
                type="button"
                aria-label="Add to wishlist"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:text-rose-500 transition-colors"
              >
                <Heart className="h-5 w-5" />
              </button>
            </div>

            <Link
              href="/cart"
              className="block w-full rounded-xl border border-slate-200 dark:border-white/15 py-3 text-center text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
            >
              View Cart
            </Link>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <p>SKU: {product.id}</p>
            <p className="capitalize">Category: {product.category}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-14 rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 overflow-hidden shadow-sm">
        <div className="flex border-b border-slate-200/70 dark:border-white/10 overflow-x-auto">
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`flex-1 min-w-[120px] px-6 py-4 text-sm font-semibold transition-all ${
                activeTab === idx
                  ? 'border-b-2 border-rose-500 dark:border-amber-400 text-rose-600 dark:text-amber-300 bg-rose-500/5 dark:bg-amber-400/5'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {activeTab === 0 && (
            <div className="space-y-4">
              <p>{product.description}</p>
              <p>
                Experience the perfect blend of luxury and functionality with
                this premium product. Crafted with attention to detail and using
                only the finest materials, this piece exemplifies excellence in
                design and quality.
              </p>
            </div>
          )}
          {activeTab === 1 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-400">Product ID</p>
                <p className="font-medium text-slate-900 dark:text-white">
                  {product.id}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Category</p>
                <p className="font-medium capitalize text-slate-900 dark:text-white">
                  {product.category}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Availability</p>
                <p className="font-medium text-slate-900 dark:text-white">
                  {stock > 0 ? 'In Stock' : 'Out of Stock'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Shipping</p>
                <p className="font-medium text-slate-900 dark:text-white">
                  Free over $500
                </p>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div className="space-y-3">
              <p>No reviews yet. Be the first to review this product!</p>
              <button
                type="button"
                className="rounded-xl border border-slate-200 dark:border-white/15 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
              >
                Write a Review
              </button>
            </div>
          )}
          {activeTab === 3 && (
            <ul className="space-y-2 list-disc list-inside">
              <li>Free shipping on orders over $500</li>
              <li>Standard shipping: 5-7 business days</li>
              <li>Express shipping: 2-3 business days</li>
              <li>International shipping available</li>
              <li>30-day return policy</li>
            </ul>
          )}
        </div>
      </div>

      {/* Toast */}
      {addedToast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-xl">
          <Check className="h-4 w-4" />
          Added to cart
        </div>
      )}
    </div>
  );
}
