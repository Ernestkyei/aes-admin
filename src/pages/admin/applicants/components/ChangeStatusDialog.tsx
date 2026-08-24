import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Clock, Loader2 } from 'lucide-react';
import type { Application } from '../types';
import { StatusBadge } from './StatusBadge';
import { STATUS_OPTIONS } from '../types';

export function ChangeStatusDialog({
  application,
  open,
  onOpenChange,
  selectedStatus,
  onSelectStatus,
  statusNote,
  onStatusNoteChange,
  isStatusUpdating,
  onUpdateStatus,
}: {
  application: Application;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedStatus: string;
  onSelectStatus: (value: string) => void;
  statusNote: string;
  onStatusNoteChange: (value: string) => void;
  isStatusUpdating: boolean;
  onUpdateStatus: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-600" />
            Update Application Status
          </DialogTitle>
          <DialogDescription>
            Change the status of <span className="font-semibold">{application.firstName} {application.lastName}</span>'s application.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
            <span className="text-sm font-medium text-gray-500">Current Status</span>
            <StatusBadge status={application.status} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" className="text-sm font-medium text-gray-700">New Status</Label>
            <Select value={selectedStatus || undefined} onValueChange={(value) => onSelectStatus(value || '')}>
              <SelectTrigger className="border-gray-200 focus:ring-blue-500">
                <SelectValue placeholder="Select new status..." />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        option.value === 'DRAFT' ? 'bg-gray-400' :
                        option.value === 'SUBMITTED' ? 'bg-blue-500' :
                        option.value === 'UNDER_REVIEW' ? 'bg-indigo-500' :
                        option.value === 'NEEDS_INFO' ? 'bg-amber-500' :
                        option.value === 'OFFERED' ? 'bg-green-500' :
                        option.value === 'REJECTED' ? 'bg-red-500' :
                        option.value === 'WAITLISTED' ? 'bg-purple-500' :
                        option.value === 'ENROLLED' ? 'bg-emerald-500' :
                        'bg-gray-400'
                      }`} />
                      {option.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="note" className="text-sm font-medium text-gray-700">Note (Optional)</Label>
            <Textarea
              id="note"
              placeholder="Add a note about this status change..."
              value={statusNote}
              onChange={(e) => onStatusNoteChange(e.target.value)}
              rows={3}
              className="border-gray-200 focus:ring-blue-500 resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isStatusUpdating} className="border-gray-200">
            Cancel
          </Button>
          <Button onClick={onUpdateStatus} disabled={!selectedStatus || isStatusUpdating} className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow transition-all">
            {isStatusUpdating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating...
              </>
            ) : (
              'Update Status'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
