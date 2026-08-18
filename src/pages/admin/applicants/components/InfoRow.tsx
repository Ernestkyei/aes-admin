import type { LucideIcon } from 'lucide-react';

interface InfoRowProps {
  icon: LucideIcon;
  label: string;
  value?: string | null;
  iconClassName?: string;
}

export function InfoRow({ icon: Icon, label, value, iconClassName = 'text-gray-400' }: InfoRowProps) {
  return (
    <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
      <Icon className={`h-5 w-5 ${iconClassName} mt-0.5 flex-shrink-0`} />
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>
        <p className="text-gray-900">{value || 'N/A'}</p>
      </div>
    </div>
  );
}
