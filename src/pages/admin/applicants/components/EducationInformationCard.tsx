import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Calendar, GraduationCap, School } from 'lucide-react';
import type { Application } from '../types';
import { InfoRow } from './InfoRow';

export function EducationInformationCard({ application }: { application: Application }) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-gray-700">
          <div className="p-2 bg-emerald-100 rounded-lg">
            <GraduationCap className="h-5 w-5 text-emerald-600" />
          </div>
          Education Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <InfoRow icon={School} label="High School" value={application.educationRecord?.highSchool} />
        <div className="grid grid-cols-2 gap-3">
          <InfoRow icon={Calendar} label="Graduation Year" value={application.educationRecord?.graduationYear} />
          <InfoRow icon={Award} label="WASSCE Aggregate" value={application.educationRecord?.wassceAggregate} />
        </div>
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Subjects</p>
          <div className="grid grid-cols-2 gap-1.5">
            {application.educationRecord?.subjects?.map((subject, idx) => (
              <div key={idx} className="flex justify-between items-center rounded-lg bg-gray-50 px-3 py-1.5 text-sm border border-gray-100 hover:bg-gray-100 transition-colors">
                <span className="text-gray-600">{subject.name}</span>
                <span className="font-semibold text-gray-900">{subject.grade || 'N/A'}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
