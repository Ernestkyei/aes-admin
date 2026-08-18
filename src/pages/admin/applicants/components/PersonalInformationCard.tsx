import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Globe, MapPin, User, UserCircle } from 'lucide-react';
import type { Application } from '../types';
import { InfoRow } from './InfoRow';

export function PersonalInformationCard({ application }: { application: Application }) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-gray-700">
          <div className="p-2 bg-blue-100 rounded-lg">
            <User className="h-5 w-5 text-blue-600" />
          </div>
          Personal Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
          <UserCircle className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Full Name</p>
            <p className="text-gray-900 font-medium">{application.firstName} {application.lastName}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <InfoRow icon={Calendar} label="Date of Birth" value={application.dateOfBirth ? new Date(application.dateOfBirth).toLocaleDateString() : 'N/A'} />
          <InfoRow icon={User} label="Gender" value={application.gender} />
        </div>
        <InfoRow icon={Globe} label="Nationality" value={application.nationality} />
        <InfoRow icon={MapPin} label="Address" value={application.address} />
      </CardContent>
    </Card>
  );
}
