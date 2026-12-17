'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  ChevronDown,
  Truck,
  CheckCircle2,
  XCircle,
  Clock,
  ShoppingBag,
  Download,
  Star,
  RotateCcw,
} from 'lucide-react';
import { orderService } from '@/services/orderService';
import { Order } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';

const formatPrice = (value: number | string) => {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return isNaN(num) || !isFinite(num) ? '0.00' : num.toFixed(2);
};

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const userOrders = await orderService.getUserOrders();
        setOrders(userOrders);
      } catch (error) {
        console.error('Error loading orders:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadOrders();
    }
  }, [user]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return {
          icon: CheckCircle2,
          classes:
            'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
        };
      case 'shipped':
        return {
          icon: Truck,
          classes:
            'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30',
        };
      case 'cancelled':
        return {
          icon: XCircle,
          classes:
            'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30',
        };
      default:
        return {
          icon: Clock,
          classes:
            'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
        };
    }
  };

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-rose-500">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/profile" className="hover:text-rose-500">
            Profile
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-slate-900 dark:text-white">
            Orders
          </span>
        </nav>

        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            My <span className="text-gradient-luxury">Orders</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
          </p>
        </div>

        {loading ? (
          <LoadingSkeleton variant="list" count={4} />
        ) : orders.length === 0 ? (
          <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 p-12 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400/20 to-rose-500/20 text-rose-500 dark:text-amber-300">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              You haven&apos;t placed any orders yet
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Start shopping to see your order history here.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center rounded-full bg-gradient-luxury-btn px-7 py-3 text-sm font-semibold"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const badge = getStatusBadge(order.status);
              const StatusIcon = badge.icon;
              const isExpanded = expandedId === order.id;

              return (
                <div
                  key={order.id}
                  className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 p-6 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                        Order #{order.id.slice(-8)}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Placed on{' '}
                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold capitalize ${badge.classes}`}
                    >
                      <StatusIcon className="h-3.5 w-3.5" />
                      {order.status}
                    </span>
                  </div>

                  {/* Accordion */}
                  <div className="rounded-2xl border border-slate-200/70 dark:border-white/10 overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : order.id)
                      }
                      className="flex w-full items-center justify-between bg-slate-50/80 dark:bg-white/5 px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      <span>
                        {order.items.length}{' '}
                        {order.items.length === 1 ? 'Item' : 'Items'}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-gradient-luxury">
                          ${formatPrice(order.totalAmount)}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="divide-y divide-slate-100 dark:divide-white/10 p-4">
                        {order.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                          >
                            <img
                              src={
                                item.product.imageUrl ||
                                '/product-images/placeholder.jpg'
                              }
                              alt={item.product.name}
                              className="h-14 w-14 rounded-xl object-cover"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-slate-900 dark:text-white truncate">
                                {item.product.name}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                Quantity: {item.quantity} × $
                                {formatPrice(item.price)}
                              </p>
                            </div>
                            <span className="font-semibold text-slate-900 dark:text-white">
                              $
                              {formatPrice(
                                (typeof item.price === 'string'
                                  ? parseFloat(item.price)
                                  : item.price) * item.quantity
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Invoice
                      </button>
                      {order.status === 'delivered' && (
                        <>
                          <button
                            type="button"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                          >
                            <Star className="h-3.5 w-3.5" />
                            Review
                          </button>
                          <button
                            type="button"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-luxury-btn px-3.5 py-2 text-xs font-semibold"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Reorder
                          </button>
                        </>
                      )}
                    </div>

                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Est. Delivery:{' '}
                      {new Date(
                        new Date(order.createdAt).getTime() +
                          7 * 24 * 60 * 60 * 1000
                      ).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
