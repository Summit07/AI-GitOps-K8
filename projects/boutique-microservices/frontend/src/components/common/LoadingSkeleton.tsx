import React from 'react';

interface LoadingSkeletonProps {
  variant?: 'product' | 'list' | 'detail';
  count?: number;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  variant = 'product',
  count = 1,
}) => {
  if (variant === 'detail') {
    return (
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 animate-pulse">
        <div className="h-[500px] rounded-3xl bg-slate-200 dark:bg-slate-800/80" />
        <div className="space-y-4 py-4">
          <div className="h-6 w-24 rounded-full bg-slate-200 dark:bg-slate-800/80" />
          <div className="h-10 w-3/4 rounded-xl bg-slate-200 dark:bg-slate-800/80" />
          <div className="h-6 w-1/3 rounded-xl bg-slate-200 dark:bg-slate-800/80" />
          <div className="h-24 w-full rounded-xl bg-slate-200 dark:bg-slate-800/80" />
          <div className="h-12 w-full rounded-xl bg-slate-200 dark:bg-slate-800/80" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`grid gap-6 ${
        variant === 'list'
          ? 'grid-cols-1'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      }`}
    >
      {Array.from({ length: count }).map((_, index) =>
        variant === 'list' ? (
          <div
            key={index}
            className="flex h-48 overflow-hidden rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 animate-pulse"
          >
            <div className="w-52 bg-slate-200 dark:bg-slate-800" />
            <div className="flex-1 p-5 space-y-3">
              <div className="h-5 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-1/4 rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ) : (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 animate-pulse"
          >
            <div className="h-64 bg-slate-200 dark:bg-slate-800" />
            <div className="p-5 space-y-3">
              <div className="h-4 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-5 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-3/5 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-9 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default LoadingSkeleton;
