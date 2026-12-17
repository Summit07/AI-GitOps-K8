'use client';

import React, { useEffect, useState, useMemo } from 'react';
import {
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
} from 'lucide-react';
import { productService } from '@/services/productService';
import { Product } from '@/types';
import { useCart } from '@/contexts/CartContext';
import ProductCard from '@/components/common/ProductCard';
import SearchBar from '@/components/common/SearchBar';
import FilterPanel, { FilterOptions } from '@/components/common/FilterPanel';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';

const CATEGORIES = ['clothing', 'accessories', 'shoes', 'bags', 'jewelry'];
const BRANDS = [
  'Gucci',
  'Prada',
  'Louis Vuitton',
  'Chanel',
  'Hermès',
  'Dior',
  'Versace',
  'Burberry',
];
const SIZES = [
  'XS',
  'S',
  'M',
  'L',
  'XL',
  'XXL',
  '36',
  '37',
  '38',
  '39',
  '40',
  '41',
  '42',
  '43',
  '44',
  '45',
  'One Size',
];
const COLORS = [
  'Black',
  'White',
  'Beige',
  'Brown',
  'Gray',
  'Navy',
  'Red',
  'Blue',
  'Green',
  'Pink',
  'Gold',
  'Silver',
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<FilterOptions | null>(null);
  const { addItem } = useCart();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const allProducts = await productService.getAll();
        setProducts(allProducts);
      } catch (error) {
        console.error('[Products] Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const maxPrice = useMemo(
    () => Math.max(...products.map((p) => p.price), 1000),
    [products]
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeFilters) {
      if (activeFilters.priceRange) {
        result = result.filter(
          (p) =>
            p.price >= activeFilters.priceRange[0] &&
            p.price <= activeFilters.priceRange[1]
        );
      }
      if (activeFilters.category) {
        result = result.filter((p) => p.category === activeFilters.category);
      }
      if (activeFilters.brand.length > 0) {
        result = result.filter(
          (p) => p.brand && activeFilters.brand.includes(p.brand)
        );
      }
      if (activeFilters.inStock) {
        result = result.filter(
          (p) => (p.inventory_quantity ?? p.inventory ?? 0) > 0
        );
      }
      if (activeFilters.rating > 0) {
        result = result.filter((p) => (p.rating ?? 0) >= activeFilters.rating);
      }
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
          return (
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime()
          );
        default:
          return 0;
      }
    });

    return result;
  }, [products, activeFilters, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-500 dark:text-amber-400">
            Luxury Catalog
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            All <span className="text-gradient-luxury">Products</span>
          </h1>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'Product' : 'Products'} Found
        </p>
      </div>

      {loading ? (
        <LoadingSkeleton count={12} />
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <FilterPanel
              onFilterChange={setActiveFilters}
              categories={CATEGORIES}
              brands={BRANDS}
              sizes={SIZES}
              colors={COLORS}
              maxPrice={maxPrice}
            />
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-6">
            {/* Search & Controls */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1">
                <SearchBar
                  onSearch={setSearchQuery}
                  placeholder="Search luxury products..."
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="rounded-xl border border-slate-200/80 dark:border-white/15 bg-white/85 dark:bg-slate-900/75 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A-Z</option>
                  <option value="newest">Newest First</option>
                </select>

                <div className="flex rounded-xl border border-slate-200/80 dark:border-white/15 bg-white/85 dark:bg-slate-900/75 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`rounded-lg p-2 transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`rounded-lg p-2 transition-colors ${
                      viewMode === 'list'
                        ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 dark:border-white/15 bg-white/85 dark:bg-slate-900/75 px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                </button>
              </div>
            </div>

            {/* Product Grid/List */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 p-12 text-center">
                <p className="font-serif text-xl font-semibold text-slate-800 dark:text-slate-200">
                  No products found matching your criteria.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSortBy('featured');
                    setActiveFilters(null);
                  }}
                  className="mt-4 rounded-full bg-gradient-luxury-btn px-6 py-2.5 text-sm font-semibold"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'list'
                    ? 'grid grid-cols-1 gap-4'
                    : 'grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3'
                }
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addItem}
                    variant={viewMode}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-full overflow-y-auto bg-white dark:bg-[#0d0d16] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                Filters
              </h3>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterPanel
              onFilterChange={(f) => {
                setActiveFilters(f);
              }}
              categories={CATEGORIES}
              brands={BRANDS}
              sizes={SIZES}
              colors={COLORS}
              maxPrice={maxPrice}
            />
          </div>
        </div>
      )}
    </div>
  );
}
