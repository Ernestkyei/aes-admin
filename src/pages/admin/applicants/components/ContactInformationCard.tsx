import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, Globe, Mail, Phone } from 'lucide-react';
import type { Application } from '../types';
import { InfoRow } from './InfoRow';

export function ContactInformationCard({ application }: { application: Application }) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-gray-700">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Mail className="h-5 w-5 text-purple-600" />
          </div>
          Contact Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <InfoRow icon={Mail} label="Email" value={application.email} />
        <InfoRow icon={Phone} label="Phone" value={application.phoneNumber} />
        <InfoRow icon={Building} label="City" value={application.city} />
        <InfoRow icon={Globe} label="Country" value={application.country} />
      </CardContent>
    </Card>
  );
}
