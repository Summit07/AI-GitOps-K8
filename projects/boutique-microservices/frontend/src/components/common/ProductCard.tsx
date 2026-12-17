'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingCart,
  Heart,
  Star,
  Eye,
  ArrowUpRight,
} from 'lucide-react';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleWishlist?: (productId: string) => void;
  isInWishlist?: boolean;
  showQuickView?: boolean;
  onQuickView?: (product: Product) => void;
  variant?: 'grid' | 'list';
}

const FALLBACK_SVG =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik04NSA3NUgxMTVWMTI1SDg1Vjc1WiIgZmlsbD0iI0QxRDFEMSIvPgo8Y2lyY2xlIGN4PSI5MCIgY3k9IjkwIiByPSI1IiBmaWxsPSIjOUExQTFIIi8+CjxwYXRoIGQ9Ik03NSAxMjVIMTI1VjE0MEg3NVYxMjVaIiBmaWxsPSIjQTFBMUExIi8+Cjwvc3ZnPgo=';

const formatPrice = (value: number | string | undefined) => {
  const num = typeof value === 'string' ? parseFloat(value) : value ?? 0;
  return isNaN(num) || !isFinite(num) ? '0.00' : num.toFixed(2);
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isInWishlist = false,
  showQuickView = true,
  onQuickView,
  variant = 'grid',
}) => {
  const [imgSrc, setImgSrc] = useState(
    product.imageUrl || '/product-images/placeholder.jpg'
  );
  const stock = product.inventory_quantity ?? product.inventory ?? 0;
  const isOutOfStock = stock === 0;

  const handleImageError = () => {
    if (imgSrc !== '/product-images/placeholder.jpg' && imgSrc !== FALLBACK_SVG) {
      setImgSrc('/product-images/placeholder.jpg');
    } else if (imgSrc !== FALLBACK_SVG) {
      setImgSrc(FALLBACK_SVG);
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 backdrop-blur-xl shadow-sm hover:shadow-xl hover:shadow-rose-500/10 dark:hover:shadow-violet-500/15 hover:-translate-y-1 transition-all duration-300 ${
        variant === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col h-full'
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800/60 ${
          variant === 'list' ? 'sm:w-56 h-56 sm:h-auto shrink-0' : 'h-64 w-full'
        }`}
      >
        <img
          src={imgSrc}
          alt={product.name}
          onError={handleImageError}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-gradient-to-r from-amber-400 to-rose-500 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow">
              New
            </span>
          )}
          {product.discountPercentage && product.discountPercentage > 0 && (
            <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white shadow">
              -{product.discountPercentage}%
            </span>
          )}
        </div>

        {/* Action Icons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {onToggleWishlist && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleWishlist(product.id);
              }}
              aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 shadow-md hover:scale-110 transition-transform"
            >
              <Heart
                className={`h-4 w-4 ${
                  isInWishlist ? 'fill-rose-500 text-rose-500' : ''
                }`}
              />
            </button>
          )}
          {showQuickView && onQuickView && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              aria-label="Quick view"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 shadow-md hover:scale-110 transition-transform"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>

        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/65 backdrop-blur-[2px]">
            <span className="rounded-full border border-white/30 bg-black/60 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="inline-block rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-2.5 py-0.5 text-[11px] font-medium capitalize text-slate-600 dark:text-slate-300">
              {product.category}
            </span>
            {product.rating && (
              <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {product.rating.toFixed(1)}
                </span>
                <span>({product.reviewCount || 0})</span>
              </div>
            )}
          </div>

          <Link href={`/products/${product.id}`} className="block group/title">
            <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-white line-clamp-1 group-hover/title:text-rose-600 dark:group-hover/title:text-amber-300 transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10">
          <div className="flex items-baseline justify-between mb-3">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-gradient-luxury">
                ${formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  ${formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {stock > 0 ? `${stock} in stock` : 'Unavailable'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/products/${product.id}`}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              disabled={isOutOfStock}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-luxury-btn px-3 py-2 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              {isOutOfStock ? 'Sold Out' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
