'use client';

import React from 'react';
import Link from 'next/link';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit,
  ShoppingBag,
  Heart,
  CreditCard,
  Settings,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function ProfilePage() {
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: ShoppingBag, label: 'Order History', path: '/orders' },
    { icon: Heart, label: 'Wishlist', path: '/products' },
    { icon: CreditCard, label: 'Payment Methods', path: '/profile' },
    { icon: Settings, label: 'Account Settings', path: '/profile' },
  ];

  const stats = [
    { label: 'Total Orders', value: '12' },
    { label: 'Wishlist Items', value: '8' },
    {
      label: 'Member Since',
      value: new Date(user?.createdAt || Date.now()).toLocaleDateString(),
    },
  ];

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="mb-8 font-serif text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
          My <span className="text-gradient-luxury">Profile</span>
        </h1>

        {user && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Profile Card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 p-6 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-rose-500 to-violet-600 font-serif text-3xl font-bold text-white shadow-lg">
                  {user.firstName.charAt(0)}
                  {user.lastName.charAt(0)}
                </div>
                <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {user.firstName} {user.lastName}
                </h2>
                <span className="mt-2 inline-block rounded-full bg-gradient-to-r from-amber-500/15 to-rose-500/15 border border-rose-500/20 px-3 py-0.5 text-xs font-semibold capitalize text-rose-600 dark:text-amber-300">
                  {user.role}
                </span>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {user.email}
                </p>

                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-white/15 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                  >
                    <Edit className="h-4 w-4" />
                    Edit Profile
                  </button>
                  <button
                    type="button"
                    onClick={logout}
                    className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-8 space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 p-5 text-center shadow-sm"
                  >
                    <p className="text-2xl font-bold text-gradient-luxury">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Personal Info */}
                <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 p-6 shadow-sm">
                  <h3 className="mb-4 font-serif text-lg font-bold text-slate-900 dark:text-white">
                    Personal Information
                  </h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-center gap-3">
                      <User className="h-4 w-4 text-amber-500" />
                      <div>
                        <p className="text-xs text-slate-400">Full Name</p>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {user.firstName} {user.lastName}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-rose-500" />
                      <div>
                        <p className="text-xs text-slate-400">Email Address</p>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-violet-500" />
                      <div>
                        <p className="text-xs text-slate-400">Phone Number</p>
                        <p className="text-slate-500 dark:text-slate-400">
                          Not provided
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-emerald-500" />
                      <div>
                        <p className="text-xs text-slate-400">Address</p>
                        <p className="text-slate-500 dark:text-slate-400">
                          Not provided
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-slate-900/75 p-6 shadow-sm">
                  <h3 className="mb-4 font-serif text-lg font-bold text-slate-900 dark:text-white">
                    Quick Actions
                  </h3>
                  <div className="space-y-2">
                    {menuItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.label}
                          href={item.path}
                          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100/80 dark:hover:bg-white/5 transition-colors"
                        >
                          <Icon className="h-4 w-4 text-rose-500 dark:text-amber-400" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
