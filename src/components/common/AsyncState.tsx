import React from 'react';
import { RefreshCw, AlertTriangle, Inbox } from 'lucide-react';

interface LoadingSkeletonProps {
  rows?: number;
  height?: string;
  className?: string;
}

export function LoadingSkeleton({ rows = 3, height = 'h-16', className = '' }: LoadingSkeletonProps) {
  return (
    <div className={`space-y-3 animate-pulse ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className={`bg-zinc-100 rounded-xl border border-zinc-200/60 ${height}`} />
      ))}
    </div>
  );
}

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  title = 'No Entities Found',
  description = 'There are currently no records matching this criteria in the Sovereign Kernel.',
  actionLabel,
  onAction,
  className = ''
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center p-8 text-center bg-zinc-50/50 border border-dashed border-zinc-200 rounded-xl ${className}`}>
      <div className="p-3 bg-zinc-100 text-zinc-400 rounded-full mb-3">
        <Inbox className="w-6 h-6" />
      </div>
      <h3 className="text-sm font-semibold text-zinc-900 mb-1">{title}</h3>
      <p className="text-xs text-zinc-500 max-w-sm mb-4">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-300 rounded-lg hover:bg-zinc-50 shadow-2xs transition-all cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = 'Failed to Load Data',
  message = 'An error occurred while querying the Sovereign Kernel Engine.',
  onRetry,
  className = ''
}: ErrorStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center p-6 text-center bg-rose-50/50 border border-rose-200 rounded-xl text-rose-900 ${className}`}>
      <div className="p-2.5 bg-rose-100 text-rose-600 rounded-full mb-3">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <h3 className="text-xs font-bold uppercase tracking-wider text-rose-900 mb-1">{title}</h3>
      <p className="text-xs text-rose-700 max-w-sm mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-800 bg-white border border-rose-200 rounded-lg hover:bg-rose-50 shadow-2xs transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry Connection</span>
        </button>
      )}
    </div>
  );
}

interface DataGuardProps {
  loading: boolean;
  error?: string | null;
  empty: boolean;
  onRetry?: () => void;
  loadingRows?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  children: React.ReactNode;
  className?: string;
}

export function DataGuard({
  loading,
  error,
  empty,
  onRetry,
  loadingRows = 3,
  emptyTitle,
  emptyDescription,
  children,
  className = ''
}: DataGuardProps) {
  if (loading) {
    return <LoadingSkeleton rows={loadingRows} className={className} />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} className={className} />;
  }

  if (empty) {
    return <EmptyState title={emptyTitle} description={emptyDescription} onAction={onRetry} className={className} />;
  }

  return <>{children}</>;
}
