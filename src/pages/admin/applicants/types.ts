export interface Application {
  id: string;
  ref: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  address: string;
  city: string;
  country: string;
  programChoice: string;
  programType: string;
  academicYear: string;
  status: 'DRAFT' | 'SUBMITTED' | 'UNDER_REVIEW' | 'NEEDS_INFO' | 'OFFERED' | 'REJECTED' | 'WAITLISTED' | 'ENROLLED' | 'WITHDRAWN';
  admissionLetterUrl: string | null;
  submittedAt: string | null;
  decisionDate: string | null;
  educationRecord: {
    highSchool: string;
    graduationYear: string;
    wassceAggregate: string;
    gpa: number | null;
    subjects: { name: string; grade: string; score: number | null }[];
  } | null;
  statusHistory: { id: string; oldStatus: string | null; newStatus: string; changedBy: string; note: string; createdAt: string }[];
}

export const STATUS_META: Record<string, { label: string; icon: any; color: string; bg: string; border: string }> = {
  DRAFT: { label: 'Draft', icon: 'clock', color: 'text-gray-700', bg: 'bg-gray-100', border: 'border-gray-300' },
  SUBMITTED: { label: 'Submitted', icon: 'send', color: 'text-blue-700', bg: 'bg-blue-100', border: 'border-blue-300' },
  UNDER_REVIEW: { label: 'Under Review', icon: 'eye', color: 'text-indigo-700', bg: 'bg-indigo-100', border: 'border-indigo-300' },
  NEEDS_INFO: { label: 'Needs Info', icon: 'alert', color: 'text-amber-700', bg: 'bg-amber-100', border: 'border-amber-300' },
  OFFERED: { label: 'Admitted', icon: 'award', color: 'text-green-700', bg: 'bg-green-100', border: 'border-green-300' },
  REJECTED: { label: 'Rejected', icon: 'x-circle', color: 'text-red-700', bg: 'bg-red-100', border: 'border-red-300' },
  WAITLISTED: { label: 'Waitlisted', icon: 'clock', color: 'text-purple-700', bg: 'bg-purple-100', border: 'border-purple-300' },
  ENROLLED: { label: 'Enrolled', icon: 'check', color: 'text-emerald-700', bg: 'bg-emerald-100', border: 'border-emerald-300' },
  WITHDRAWN: { label: 'Withdrawn', icon: 'x-circle', color: 'text-gray-700', bg: 'bg-gray-100', border: 'border-gray-300' },
};

export const STATUS_OPTIONS = [
  { value: 'DRAFT', label: 'Draft' },
  { value: 'SUBMITTED', label: 'Submitted' },
  { value: 'UNDER_REVIEW', label: 'Under Review' },
  { value: 'NEEDS_INFO', label: 'Needs Info' },
  { value: 'OFFERED', label: 'Admitted' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'WAITLISTED', label: 'Waitlisted' },
  { value: 'ENROLLED', label: 'Enrolled' },
  { value: 'WITHDRAWN', label: 'Withdrawn' },
];
