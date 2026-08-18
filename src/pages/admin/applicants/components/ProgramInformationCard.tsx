import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, BookOpen, Briefcase, Calendar, Clock, FileText } from 'lucide-react';
import type { Application } from '../types';
import { InfoRow } from './InfoRow';

export function ProgramInformationCard({ application }: { application: Application }) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-gray-700">
          <div className="p-2 bg-amber-100 rounded-lg">
            <FileText className="h-5 w-5 text-amber-600" />
          </div>
          Program Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <InfoRow icon={BookOpen} label="Program" value={application.programChoice} />
        <div className="grid grid-cols-2 gap-3">
          <InfoRow icon={Briefcase} label="Program Type" value={application.programType} />
          <InfoRow icon={Calendar} label="Academic Year" value={application.academicYear} />
        </div>
        <InfoRow icon={Clock} label="Submitted" value={application.submittedAt ? new Date(application.submittedAt).toLocaleDateString() : 'Not submitted'} />
        {application.decisionDate && (
          <InfoRow icon={Award} label="Decision Date" value={new Date(application.decisionDate).toLocaleDateString()} />
        )}
      </CardContent>
    </Card>
  );
}
