import { Badge } from '@/components/ui/badge';
import { Clock, Send, Eye, AlertCircle, Award, XCircle, CheckCircle2 } from 'lucide-react';
import type { Application } from '../types';

const STATUS_META: Record<string, { label: string; icon: any; color: string; bg: string; border: string }> = {
  DRAFT: { label: 'Draft', icon: Clock, color: 'text-gray-700', bg: 'bg-gray-100', border: 'border-gray-300' },
  SUBMITTED: { label: 'Submitted', icon: Send, color: 'text-blue-700', bg: 'bg-blue-100', border: 'border-blue-300' },
  UNDER_REVIEW: { label: 'Under Review', icon: Eye, color: 'text-indigo-700', bg: 'bg-indigo-100', border: 'border-indigo-300' },
  NEEDS_INFO: { label: 'Needs Info', icon: AlertCircle, color: 'text-amber-700', bg: 'bg-amber-100', border: 'border-amber-300' },
  OFFERED: { label: 'Admitted', icon: Award, color: 'text-green-700', bg: 'bg-green-100', border: 'border-green-300' },
  REJECTED: { label: 'Rejected', icon: XCircle, color: 'text-red-700', bg: 'bg-red-100', border: 'border-red-300' },
  WAITLISTED: { label: 'Waitlisted', icon: Clock, color: 'text-purple-700', bg: 'bg-purple-100', border: 'border-purple-300' },
  ENROLLED: { label: 'Enrolled', icon: CheckCircle2, color: 'text-emerald-700', bg: 'bg-emerald-100', border: 'border-emerald-300' },
  WITHDRAWN: { label: 'Withdrawn', icon: XCircle, color: 'text-gray-700', bg: 'bg-gray-100', border: 'border-gray-300' },
};

interface StatusBadgeProps {
  status: Application['status'];
  size?: 'sm' | 'md' | 'lg';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const meta = STATUS_META[status] || STATUS_META.DRAFT;
  const Icon = meta.icon;
  const sizeClasses = {
    sm: 'text-xs px-2.5 py-0.5 gap-1',
    md: 'text-sm px-3 py-1 gap-1.5',
    lg: 'text-base px-4 py-1.5 gap-2',
  };

  return (
    <Badge
      variant="outline"
      className={`font-medium ${meta.bg} ${meta.color} ${meta.border} ${sizeClasses[size]} transition-all hover:scale-105`}
    >
      <Icon className={size === 'sm' ? 'h-3 w-3' : size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} />
      {meta.label}
    </Badge>
  );
}
