// src/pages/admin/applicants/ApplicationDetail.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Eye,
  FileText,
  Loader2,
  Printer,
  Send,
  CheckCircle2,
  XCircle,
  Clock,
  Mail,
  User,
  AlertCircle,
  Plus,
  GraduationCap,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import toast from 'react-hot-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ============================================================
// TYPES
// ============================================================

interface Application {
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

// ============================================================
// STATUS META
// ============================================================

const STATUS_META: Record<string, { label: string; icon: any; color: string; bg: string }> = {
  DRAFT: { label: 'Draft', icon: Clock, color: 'text-gray-700', bg: 'bg-gray-50 border-gray-200' },
  SUBMITTED: { label: 'Submitted', icon: Clock, color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
  UNDER_REVIEW: { label: 'Under Review', icon: Eye, color: 'text-indigo-700', bg: 'bg-indigo-50 border-indigo-200' },
  NEEDS_INFO: { label: 'Needs Info', icon: AlertCircle, color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
  OFFERED: { label: 'Admitted', icon: CheckCircle2, color: 'text-green-700', bg: 'bg-green-50 border-green-200' },
  REJECTED: { label: 'Rejected', icon: XCircle, color: 'text-red-700', bg: 'bg-red-50 border-red-200' },
  WAITLISTED: { label: 'Waitlisted', icon: Clock, color: 'text-purple-700', bg: 'bg-purple-50 border-purple-200' },
  ENROLLED: { label: 'Enrolled', icon: CheckCircle2, color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
  WITHDRAWN: { label: 'Withdrawn', icon: XCircle, color: 'text-gray-700', bg: 'bg-gray-50 border-gray-200' },
};

const STATUS_OPTIONS = [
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

// ============================================================
// STATUS BADGE COMPONENT
// ============================================================

interface StatusBadgeProps {
  status: Application['status'];
  size?: 'sm' | 'md';
}

function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const meta = STATUS_META[status] || STATUS_META.DRAFT;
  const Icon = meta.icon;
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1';
  
  return (
    <Badge variant="outline" className={`gap-1.5 font-normal ${meta.bg} ${meta.color} ${sizeClasses}`}>
      <Icon className={size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'} />
      {meta.label}
    </Badge>
  );
}

// ============================================================
// MAIN COMPONENT - NO AUTH CHECK
// ============================================================

const ApplicationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [application, setApplication] = useState<Application | null>(null);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [statusNote, setStatusNote] = useState('');
  const [isStatusUpdating, setIsStatusUpdating] = useState(false);

  // ============================================================
  // MOCK DATA
  // ============================================================

  const getMockData = (applicantId: string): Application => {
    const mockData: Record<string, Application> = {
      'AES-2026-0341': {
        id: applicantId,
        ref: 'AES-2026-0341',
        firstName: 'Kwabena',
        lastName: 'Osei',
        email: 'kwabena@example.com',
        phoneNumber: '0244123456',
        dateOfBirth: '2005-03-15',
        gender: 'MALE',
        nationality: 'Ghanaian',
        address: '123 Independence Avenue',
        city: 'Accra',
        country: 'Ghana',
        programChoice: 'BSc Computer Science',
        programType: 'UNDERGRAD',
        academicYear: '2026/2027',
        status: 'OFFERED',
        admissionLetterUrl: '/uploads/admission-letters/admission-letter-AES-2026-0341.pdf',
        submittedAt: '2026-07-20T10:30:00Z',
        decisionDate: '2026-08-15T09:00:00Z',
        educationRecord: {
          highSchool: 'Prempeh College',
          graduationYear: '2025',
          wassceAggregate: '12',
          gpa: 3.8,
          subjects: [
            { name: 'Mathematics', grade: 'A1', score: null },
            { name: 'English', grade: 'A1', score: null },
            { name: 'Integrated Science', grade: 'A1', score: null },
            { name: 'Social Studies', grade: 'A1', score: null },
            { name: 'Elective Mathematics', grade: 'B2', score: null },
            { name: 'Physics', grade: 'B2', score: null },
            { name: 'Chemistry', grade: 'B2', score: null },
            { name: 'Biology', grade: 'A1', score: null },
          ]
        },
        statusHistory: [
          { id: 'h1', oldStatus: null, newStatus: 'DRAFT', changedBy: 'system', note: 'Application created', createdAt: '2026-07-18T08:00:00Z' },
          { id: 'h2', oldStatus: 'DRAFT', newStatus: 'SUBMITTED', changedBy: 'applicant', note: 'Application submitted', createdAt: '2026-07-20T10:30:00Z' },
          { id: 'h3', oldStatus: 'SUBMITTED', newStatus: 'UNDER_REVIEW', changedBy: 'admin_123', note: 'Started review', createdAt: '2026-07-22T11:00:00Z' },
          { id: 'h4', oldStatus: 'UNDER_REVIEW', newStatus: 'OFFERED', changedBy: 'admin_123', note: 'Admission offered - Excellent academic record', createdAt: '2026-08-15T09:00:00Z' },
        ]
      },
      'AES-2026-0340': {
        id: applicantId,
        ref: 'AES-2026-0340',
        firstName: 'Ama',
        lastName: 'Serwaa Boateng',
        email: 'ama@example.com',
        phoneNumber: '0244789012',
        dateOfBirth: '2004-08-22',
        gender: 'FEMALE',
        nationality: 'Ghanaian',
        address: '456 Liberation Road',
        city: 'Accra',
        country: 'Ghana',
        programChoice: 'BSc Nursing',
        programType: 'UNDERGRAD',
        academicYear: '2026/2027',
        status: 'SUBMITTED',
        admissionLetterUrl: null,
        submittedAt: '2026-07-18T14:30:00Z',
        decisionDate: null,
        educationRecord: {
          highSchool: 'Mfantsiman Girls',
          graduationYear: '2025',
          wassceAggregate: '10',
          gpa: 3.9,
          subjects: [
            { name: 'Mathematics', grade: 'A1', score: null },
            { name: 'English', grade: 'A1', score: null },
            { name: 'Integrated Science', grade: 'A1', score: null },
            { name: 'Social Studies', grade: 'A1', score: null },
          ]
        },
        statusHistory: [
          { id: 'h1', oldStatus: null, newStatus: 'DRAFT', changedBy: 'system', note: 'Application created', createdAt: '2026-07-16T08:00:00Z' },
          { id: 'h2', oldStatus: 'DRAFT', newStatus: 'SUBMITTED', changedBy: 'applicant', note: 'Application submitted', createdAt: '2026-07-18T14:30:00Z' },
        ]
      },
      'AES-2026-0339': {
        id: applicantId,
        ref: 'AES-2026-0339',
        firstName: 'Yaw',
        lastName: 'Mensah Darko',
        email: 'yaw@example.com',
        phoneNumber: '0244567890',
        dateOfBirth: '2005-01-10',
        gender: 'MALE',
        nationality: 'Ghanaian',
        address: '789 High Street',
        city: 'Kumasi',
        country: 'Ghana',
        programChoice: 'BA Economics',
        programType: 'UNDERGRAD',
        academicYear: '2026/2027',
        status: 'REJECTED',
        admissionLetterUrl: null,
        submittedAt: '2026-07-17T09:00:00Z',
        decisionDate: '2026-08-10T16:00:00Z',
        educationRecord: {
          highSchool: 'Opoku Ware School',
          graduationYear: '2025',
          wassceAggregate: '15',
          gpa: 2.8,
          subjects: [
            { name: 'Mathematics', grade: 'B3', score: null },
            { name: 'English', grade: 'B2', score: null },
            { name: 'Integrated Science', grade: 'B3', score: null },
            { name: 'Social Studies', grade: 'B2', score: null },
          ]
        },
        statusHistory: [
          { id: 'h1', oldStatus: null, newStatus: 'DRAFT', changedBy: 'system', note: 'Application created', createdAt: '2026-07-15T08:00:00Z' },
          { id: 'h2', oldStatus: 'DRAFT', newStatus: 'SUBMITTED', changedBy: 'applicant', note: 'Application submitted', createdAt: '2026-07-17T09:00:00Z' },
          { id: 'h3', oldStatus: 'SUBMITTED', newStatus: 'UNDER_REVIEW', changedBy: 'admin_456', note: 'Started review', createdAt: '2026-07-20T11:00:00Z' },
          { id: 'h4', oldStatus: 'UNDER_REVIEW', newStatus: 'REJECTED', changedBy: 'admin_456', note: 'Application rejected - Aggregate too low', createdAt: '2026-08-10T16:00:00Z' },
        ]
      },
      'AES-2026-0338': {
        id: applicantId,
        ref: 'AES-2026-0338',
        firstName: 'Efua',
        lastName: 'Adjei',
        email: 'efua@example.com',
        phoneNumber: '0244901234',
        dateOfBirth: '2005-06-05',
        gender: 'FEMALE',
        nationality: 'Ghanaian',
        address: '321 Castle Road',
        city: 'Cape Coast',
        country: 'Ghana',
        programChoice: 'BSc Civil Engineering',
        programType: 'UNDERGRAD',
        academicYear: '2026/2027',
        status: 'UNDER_REVIEW',
        admissionLetterUrl: null,
        submittedAt: '2026-07-19T11:00:00Z',
        decisionDate: null,
        educationRecord: {
          highSchool: 'Mfantsiman Girls',
          graduationYear: '2025',
          wassceAggregate: '11',
          gpa: 3.7,
          subjects: [
            { name: 'Mathematics', grade: 'A1', score: null },
            { name: 'English', grade: 'B2', score: null },
            { name: 'Integrated Science', grade: 'A1', score: null },
            { name: 'Social Studies', grade: 'A1', score: null },
          ]
        },
        statusHistory: [
          { id: 'h1', oldStatus: null, newStatus: 'DRAFT', changedBy: 'system', note: 'Application created', createdAt: '2026-07-17T08:00:00Z' },
          { id: 'h2', oldStatus: 'DRAFT', newStatus: 'SUBMITTED', changedBy: 'applicant', note: 'Application submitted', createdAt: '2026-07-19T11:00:00Z' },
          { id: 'h3', oldStatus: 'SUBMITTED', newStatus: 'UNDER_REVIEW', changedBy: 'admin_123', note: 'Started review - Documents verified', createdAt: '2026-07-22T09:00:00Z' },
        ]
      },
    };

    return mockData[applicantId] || {
      ...mockData['AES-2026-0341'],
      id: applicantId,
      ref: applicantId || 'UNKNOWN',
      firstName: 'Unknown',
      lastName: 'Applicant',
      status: 'DRAFT',
    };
  };

  // ============================================================
  // LOAD DATA
  // ============================================================

  useEffect(() => {
    setTimeout(() => {
      const data = getMockData(id || 'AES-2026-0341');
      setApplication(data);
      setLoading(false);
    }, 800);
  }, [id]);

  // ============================================================
  // UI ACTIONS
  // ============================================================

  const handleGenerateLetter = async () => {
    setActionLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setApplication(prev => prev ? { ...prev, admissionLetterUrl: '/uploads/admission-letters/admission-letter-AES-2026-0341.pdf' } : null);
    toast.success('Admission letter generated successfully!');
    setActionLoading(false);
  };

  const handleDownloadLetter = () => {
    toast.success('Downloading PDF...');
  };

  const handlePreviewLetter = () => {
    toast('Previewing letter...');
  };

  const handlePrintLetter = () => {
    toast('Printing letter...');
  };

  const handleSendLetter = async () => {
    setActionLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Admission letter sent to applicant\'s email!');
    setActionLoading(false);
  };

  const handleUpdateStatus = async () => {
    if (!selectedStatus) return;
    setIsStatusUpdating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setApplication(prev => prev ? { 
      ...prev, 
      status: selectedStatus as Application['status'],
      ...(selectedStatus === 'OFFERED' || selectedStatus === 'REJECTED' 
        ? { decisionDate: new Date().toISOString() } 
        : {}),
    } : null);
    toast.success(`Status updated to ${selectedStatus}`);
    setStatusDialogOpen(false);
    setSelectedStatus('');
    setStatusNote('');
    setIsStatusUpdating(false);
  };

  // ============================================================
  // RENDER
  // ============================================================

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-sm text-gray-500">Loading application details...</p>
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">Application not found</p>
        <Button onClick={() => navigate('/admin/applicants')} className="mt-4">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/admin/applicants')}
            className="border-gray-200"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {application.firstName} {application.lastName}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
              <span>{application.ref}</span>
              <span>•</span>
              <span>{application.programChoice}</span>
              <span>•</span>
              <StatusBadge status={application.status} size="sm" />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            onClick={() => setStatusDialogOpen(true)}
            variant="outline"
            className="border-gray-200"
          >
            Change Status
          </Button>
          <Button
            onClick={() => navigate('/admin/applicants')}
            variant="outline"
            className="border-gray-200"
          >
            Back to List
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* ADMISSION LETTER SECTION */}
        {application.status === 'OFFERED' && (
          <Card className="border-green-200 bg-green-50/30">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-green-700">
                <FileText className="h-5 w-5" />
                Admission Letter
              </CardTitle>
            </CardHeader>
            <CardContent>
              {application.admissionLetterUrl ? (
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    onClick={handleDownloadLetter}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Button>
                  <Button
                    onClick={handlePreviewLetter}
                    variant="outline"
                    className="border-green-300 text-green-700 hover:bg-green-100"
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    Preview
                  </Button>
                  <Button
                    onClick={handlePrintLetter}
                    variant="outline"
                    className="border-green-300 text-green-700 hover:bg-green-100"
                  >
                    <Printer className="mr-2 h-4 w-4" />
                    Print
                  </Button>
                  <Button
                    onClick={handleSendLetter}
                    variant="outline"
                    className="border-blue-300 text-blue-700 hover:bg-blue-100"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send to Applicant
                  </Button>
                  <Button
                    onClick={handleGenerateLetter}
                    variant="ghost"
                    disabled={actionLoading}
                    className="text-gray-500 hover:bg-gray-100"
                  >
                    {actionLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Plus className="mr-2 h-4 w-4" />
                    )}
                    Regenerate
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={handleGenerateLetter}
                  disabled={actionLoading}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  {actionLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <FileText className="mr-2 h-4 w-4" />
                      Generate Admission Letter
                    </>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* APPLICATION INFO GRID */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-gray-500" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500">Full Name</p>
                <p className="text-gray-900">{application.firstName} {application.lastName}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Date of Birth</p>
                  <p className="text-gray-900">
                    {application.dateOfBirth ? new Date(application.dateOfBirth).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Gender</p>
                  <p className="text-gray-900">{application.gender || 'N/A'}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Nationality</p>
                <p className="text-gray-900">{application.nationality || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Address</p>
                <p className="text-gray-900">{application.address || 'N/A'}</p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-gray-500" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500">Email</p>
                <p className="text-gray-900">{application.email || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Phone</p>
                <p className="text-gray-900">{application.phoneNumber || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">City</p>
                <p className="text-gray-900">{application.city || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Country</p>
                <p className="text-gray-900">{application.country || 'N/A'}</p>
              </div>
            </CardContent>
          </Card>

          {/* Program Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-gray-500" />
                Program Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500">Program</p>
                <p className="text-gray-900 font-medium">{application.programChoice}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Program Type</p>
                  <p className="text-gray-900">{application.programType || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Academic Year</p>
                  <p className="text-gray-900">{application.academicYear || 'N/A'}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Submitted</p>
                <p className="text-gray-900">
                  {application.submittedAt ? new Date(application.submittedAt).toLocaleDateString() : 'Not submitted'}
                </p>
              </div>
              {application.decisionDate && (
                <div>
                  <p className="text-sm font-medium text-gray-500">Decision Date</p>
                  <p className="text-gray-900">{new Date(application.decisionDate).toLocaleDateString()}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Education Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-gray-500" />
                Education Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500">High School</p>
                <p className="text-gray-900">{application.educationRecord?.highSchool || 'N/A'}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Graduation Year</p>
                  <p className="text-gray-900">{application.educationRecord?.graduationYear || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">WASSCE Aggregate</p>
                  <p className="text-gray-900">{application.educationRecord?.wassceAggregate || 'N/A'}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Subjects</p>
                <div className="mt-2 grid grid-cols-2 gap-1">
                  {application.educationRecord?.subjects?.map((subject, idx) => (
                    <div key={idx} className="flex justify-between rounded bg-gray-50 px-3 py-1 text-sm">
                      <span className="text-gray-600">{subject.name}</span>
                      <span className="font-medium text-gray-900">{subject.grade || 'N/A'}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Status Timeline */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-gray-500" />
                Status Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-6">
                {application.statusHistory?.map((history, idx) => {
                  const oldMeta = STATUS_META[history.oldStatus || 'DRAFT'];
                  const newMeta = STATUS_META[history.newStatus];
                  const NewIcon = newMeta?.icon || Clock;

                  return (
                    <div key={history.id} className="relative flex gap-4">
                      {idx < application.statusHistory!.length - 1 && (
                        <div className="absolute left-5 top-7 h-full w-0.5 bg-gray-200" />
                      )}
                      <div className={`relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${newMeta?.bg || 'bg-blue-100'}`}>
                        <NewIcon className={`h-5 w-5 ${newMeta?.color || 'text-blue-600'}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`font-medium ${newMeta?.color || 'text-gray-900'}`}>
                            {newMeta?.label || history.newStatus}
                          </span>
                          {history.oldStatus && (
                            <span className="text-sm text-gray-400">
                              from {oldMeta?.label || history.oldStatus}
                            </span>
                          )}
                          <span className="text-sm text-gray-400">
                            {new Date(history.createdAt).toLocaleString()}
                          </span>
                        </div>
                        {history.note && (
                          <p className="text-sm text-gray-600">{history.note}</p>
                        )}
                        <p className="text-xs text-gray-400">By: {history.changedBy}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* UPDATE STATUS DIALOG */}
      <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Update Application Status</DialogTitle>
            <DialogDescription>
              Change the status of {application.firstName} {application.lastName}'s application.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Current Status</Label>
              <StatusBadge status={application.status} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">New Status</Label>
              <Select 
                value={selectedStatus || undefined} 
                onValueChange={(value) => setSelectedStatus(value || '')}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select new status..." />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">Note (Optional)</Label>
              <Textarea
                id="note"
                placeholder="Add a note about this status change..."
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setStatusDialogOpen(false)}
              disabled={isStatusUpdating}
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdateStatus}
              disabled={!selectedStatus || isStatusUpdating}
              className="bg-blue-600 hover:bg-blue-700"
            >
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
    </div>
  );
};

export default ApplicationDetail;