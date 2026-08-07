import React from 'react';

export type KernelLifecycleState = 'declared' | 'active' | 'mutating' | 'terminal' | 'archived' | string;

interface LifecycleBadgeProps {
  state: KernelLifecycleState;
  size?: 'sm' | 'md' | 'lg';
  showDot?: boolean;
  className?: string;
}

export function getLifecycleBadgeStyle(state: KernelLifecycleState) {
  const norm = (state || 'active').toLowerCase().trim();
  switch (norm) {
    case 'declared':
    case 'draft':
    case 'pending':
      return {
        bg: 'bg-amber-50 text-amber-700 border-amber-200/80',
        dot: 'bg-amber-500',
        label: 'DECLARED',
        iconColor: 'text-amber-500'
      };
    case 'active':
    case 'live':
    case 'approved':
    case 'completed':
    case 'running':
      return {
        bg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
        dot: 'bg-emerald-500',
        label: 'ACTIVE',
        iconColor: 'text-emerald-500'
      };
    case 'mutating':
    case 'syncing':
    case 'processing':
    case 'in_progress':
      return {
        bg: 'bg-purple-50 text-purple-700 border-purple-200/80',
        dot: 'bg-purple-500',
        label: 'MUTATING',
        iconColor: 'text-purple-500'
      };
    case 'terminal':
    case 'rejected':
    case 'failed':
    case 'stopped':
      return {
        bg: 'bg-rose-50 text-rose-700 border-rose-200/80',
        dot: 'bg-rose-500',
        label: 'TERMINAL',
        iconColor: 'text-rose-500'
      };
    case 'archived':
    case 'inactive':
    case 'closed':
      return {
        bg: 'bg-zinc-100 text-zinc-600 border-zinc-200',
        dot: 'bg-zinc-400',
        label: 'ARCHIVED',
        iconColor: 'text-zinc-400'
      };
    default:
      return {
        bg: 'bg-zinc-100 text-zinc-700 border-zinc-200',
        dot: 'bg-zinc-500',
        label: (state || 'UNKNOWN').toUpperCase(),
        iconColor: 'text-zinc-500'
      };
  }
}

export default function LifecycleBadge({
  state,
  size = 'md',
  showDot = true,
  className = ''
}: LifecycleBadgeProps) {
  const style = getLifecycleBadgeStyle(state);

  const sizeClasses = {
    sm: 'px-1.5 py-0.5 text-[10px]',
    md: 'px-2 py-0.5 text-xs',
    lg: 'px-2.5 py-1 text-xs'
  }[size];

  const dotSizeClasses = {
    sm: 'w-1 h-1',
    md: 'w-1.5 h-1.5',
    lg: 'w-2 h-2'
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono font-medium rounded-md border uppercase tracking-wider ${style.bg} ${sizeClasses} ${className}`}
    >
      {showDot && (
        <span className={`rounded-full shrink-0 ${style.dot} ${dotSizeClasses}`} />
      )}
      <span>{style.label}</span>
    </span>
  );
}
