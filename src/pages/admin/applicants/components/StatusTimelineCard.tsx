import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, History } from 'lucide-react';
import type { Application } from '../types';

const STATUS_META: Record<string, { label: string; icon: any; color: string; bg: string; border: string }> = {
  DRAFT: { label: 'Draft', icon: Clock, color: 'text-gray-700', bg: 'bg-gray-100', border: 'border-gray-300' },
  SUBMITTED: { label: 'Submitted', icon: Clock, color: 'text-blue-700', bg: 'bg-blue-100', border: 'border-blue-300' },
  UNDER_REVIEW: { label: 'Under Review', icon: Clock, color: 'text-indigo-700', bg: 'bg-indigo-100', border: 'border-indigo-300' },
  NEEDS_INFO: { label: 'Needs Info', icon: Clock, color: 'text-amber-700', bg: 'bg-amber-100', border: 'border-amber-300' },
  OFFERED: { label: 'Admitted', icon: Clock, color: 'text-green-700', bg: 'bg-green-100', border: 'border-green-300' },
  REJECTED: { label: 'Rejected', icon: Clock, color: 'text-red-700', bg: 'bg-red-100', border: 'border-red-300' },
  WAITLISTED: { label: 'Waitlisted', icon: Clock, color: 'text-purple-700', bg: 'bg-purple-100', border: 'border-purple-300' },
  ENROLLED: { label: 'Enrolled', icon: Clock, color: 'text-emerald-700', bg: 'bg-emerald-100', border: 'border-emerald-300' },
  WITHDRAWN: { label: 'Withdrawn', icon: Clock, color: 'text-gray-700', bg: 'bg-gray-100', border: 'border-gray-300' },
};

export function StatusTimelineCard({ application }: { application: Application }) {
  return (
    <Card className="lg:col-span-2 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-gray-700">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <History className="h-5 w-5 text-indigo-600" />
          </div>
          Status Timeline
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-0">
          {application.statusHistory?.map((history, idx) => {
            const oldMeta = STATUS_META[history.oldStatus || 'DRAFT'];
            const newMeta = STATUS_META[history.newStatus];
            const NewIcon = newMeta?.icon || Clock;

            return (
              <div key={history.id} className="relative flex gap-4 pb-6 last:pb-0">
                {idx < application.statusHistory!.length - 1 && (
                  <div className="absolute left-5 top-10 h-full w-0.5 bg-gradient-to-b from-gray-300 to-gray-200" />
                )}
                <div className={`relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${newMeta?.bg || 'bg-blue-100'} border-2 ${newMeta?.border || 'border-blue-200'} shadow-sm`}>
                  <NewIcon className={`h-5 w-5 ${newMeta?.color || 'text-blue-600'}`} />
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`font-semibold ${newMeta?.color || 'text-gray-900'}`}>
                      {newMeta?.label || history.newStatus}
                    </span>
                    {history.oldStatus && (
                      <span className="text-sm text-gray-400">
                        from <span className="font-medium">{oldMeta?.label || history.oldStatus}</span>
                      </span>
                    )}
                    <span className="text-xs text-gray-400 font-mono ml-auto">
                      {new Date(history.createdAt).toLocaleString()}
                    </span>
                  </div>
                  {history.note && (
                    <p className="text-sm text-gray-600 mt-0.5 bg-gray-50 p-1.5 rounded border border-gray-100">
                      {history.note}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mt-0.5">
                    By: <span className="font-medium">{history.changedBy}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
