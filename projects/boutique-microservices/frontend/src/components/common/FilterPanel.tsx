'use client';

import React, { useState } from 'react';
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react';

export interface FilterOptions {
  priceRange: [number, number];
  category: string;
  brand: string[];
  size: string[];
  color: string[];
  rating: number;
  inStock: boolean;
}

interface FilterPanelProps {
  onFilterChange: (filters: FilterOptions) => void;
  categories: string[];
  brands: string[];
  sizes: string[];
  colors: string[];
  maxPrice: number;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  onFilterChange,
  categories,
  brands,
  sizes,
  colors,
  maxPrice,
}) => {
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, maxPrice],
    category: '',
    brand: [],
    size: [],
    color: [],
    rating: 0,
    inStock: false,
  });

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    price: true,
    category: true,
    brand: false,
    size: false,
    color: false,
    rating: false,
  });

  const toggleSection = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const updateFilters = (next: FilterOptions) => {
    setFilters(next);
    onFilterChange(next);
  };

  const toggleArrayItem = (
    key: 'brand' | 'size' | 'color',
    value: string
  ) => {
    const current = filters[key];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updateFilters({ ...filters, [key]: next });
  };

  const clearFilters = () => {
    updateFilters({
      priceRange: [0, maxPrice],
      category: '',
      brand: [],
      size: [],
      color: [],
      rating: 0,
      inStock: false,
    });
  };

  const activeFilterCount =
    [
      filters.category,
      filters.brand.length,
      filters.size.length,
      filters.color.length,
      filters.rating,
      filters.inStock,
    ].filter(Boolean).length +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice ? 1 : 0);

  return (
    <div className="sticky top-24 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 backdrop-blur-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-rose-500 dark:text-amber-400" />
          <h2 className="font-serif text-lg font-semibold text-slate-900 dark:text-white">
            Filters
          </h2>
          {activeFilterCount > 0 && (
            <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-gradient-to-r from-amber-500 to-rose-500 px-1.5 text-[11px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-amber-300 hover:underline"
          >
            <X className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* Price Range */}
      <div className="border-t border-slate-100 dark:border-white/10 pt-3">
        <button
          type="button"
          onClick={() => toggleSection('price')}
          className="flex w-full items-center justify-between py-1 text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          Price Range
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              openSections.price ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections.price && (
          <div className="mt-3 space-y-2">
            <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}</span>
            </div>
            <input
              type="range"
              min={0}
              max={maxPrice}
              step={25}
              value={filters.priceRange[1]}
              onChange={(e) =>
                updateFilters({
                  ...filters,
                  priceRange: [filters.priceRange[0], Number(e.target.value)],
                })
              }
              className="w-full accent-rose-500 dark:accent-amber-400 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Category */}
      <div className="border-t border-slate-100 dark:border-white/10 pt-3">
        <button
          type="button"
          onClick={() => toggleSection('category')}
          className="flex w-full items-center justify-between py-1 text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          Category
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              openSections.category ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections.category && (
          <select
            value={filters.category}
            onChange={(e) =>
              updateFilters({ ...filters, category: e.target.value })
            }
            className="mt-2 w-full rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-slate-800/80 px-3 py-2 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Brand */}
      <div className="border-t border-slate-100 dark:border-white/10 pt-3">
        <button
          type="button"
          onClick={() => toggleSection('brand')}
          className="flex w-full items-center justify-between py-1 text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          Brand
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              openSections.brand ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections.brand && (
          <div className="mt-2 space-y-1.5">
            {brands.map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.brand.includes(brand)}
                  onChange={() => toggleArrayItem('brand', brand)}
                  className="rounded border-slate-300 accent-rose-500 dark:accent-amber-400"
                />
                {brand}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Size */}
      <div className="border-t border-slate-100 dark:border-white/10 pt-3">
        <button
          type="button"
          onClick={() => toggleSection('size')}
          className="flex w-full items-center justify-between py-1 text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          Size
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              openSections.size ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections.size && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {sizes.map((size) => {
              const selected = filters.size.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleArrayItem('size', size)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                    selected
                      ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white'
                      : 'border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-rose-400'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Color */}
      <div className="border-t border-slate-100 dark:border-white/10 pt-3">
        <button
          type="button"
          onClick={() => toggleSection('color')}
          className="flex w-full items-center justify-between py-1 text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          Color
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              openSections.color ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections.color && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {colors.map((color) => {
              const selected = filters.color.includes(color);
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => toggleArrayItem('color', color)}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition-all ${
                    selected
                      ? 'bg-gradient-to-r from-rose-500 to-violet-600 text-white'
                      : 'border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-rose-400'
                  }`}
                >
                  {color}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="border-t border-slate-100 dark:border-white/10 pt-3">
        <button
          type="button"
          onClick={() => toggleSection('rating')}
          className="flex w-full items-center justify-between py-1 text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          Rating
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              openSections.rating ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections.rating && (
          <div className="mt-2 space-y-1.5">
            {[4, 3, 2, 1].map((rating) => (
              <label
                key={rating}
                className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.rating === rating}
                  onChange={() =>
                    updateFilters({
                      ...filters,
                      rating: filters.rating === rating ? 0 : rating,
                    })
                  }
                  className="rounded border-slate-300 accent-rose-500 dark:accent-amber-400"
                />
                {rating} Stars & Up
              </label>
            ))}
          </div>
        )}
      </div>

      {/* In Stock */}
      <div className="border-t border-slate-100 dark:border-white/10 pt-3">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={() =>
              updateFilters({ ...filters, inStock: !filters.inStock })
            }
            className="rounded border-slate-300 accent-rose-500 dark:accent-amber-400"
          />
          In Stock Only
        </label>
      </div>
    </div>
  );
};

export default FilterPanel;
