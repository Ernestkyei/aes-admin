// src/pages/admin/applicants/ApplicationDetail.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, XCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import toast from 'react-hot-toast';
import { StatusBadge } from './components/StatusBadge';
import { PersonalInformationCard } from './components/PersonalInformationCard';
import { ContactInformationCard } from './components/ContactInformationCard';
import { ProgramInformationCard } from './components/ProgramInformationCard';
import { EducationInformationCard } from './components/EducationInformationCard';
import { StatusTimelineCard } from './components/StatusTimelineCard';
import { AdmissionLetterCard } from './components/AdmissionLetterCard';
import { ChangeStatusDialog } from './components/ChangeStatusDialog';
import type { Application } from './types';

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
          ],
        },
        statusHistory: [
          { id: 'h1', oldStatus: null, newStatus: 'DRAFT', changedBy: 'system', note: 'Application created', createdAt: '2026-07-18T08:00:00Z' },
          { id: 'h2', oldStatus: 'DRAFT', newStatus: 'SUBMITTED', changedBy: 'applicant', note: 'Application submitted', createdAt: '2026-07-20T10:30:00Z' },
          { id: 'h3', oldStatus: 'SUBMITTED', newStatus: 'UNDER_REVIEW', changedBy: 'admin_123', note: 'Started review', createdAt: '2026-07-22T11:00:00Z' },
          { id: 'h4', oldStatus: 'UNDER_REVIEW', newStatus: 'OFFERED', changedBy: 'admin_123', note: 'Admission offered - Excellent academic record', createdAt: '2026-08-15T09:00:00Z' },
        ],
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
          ],
        },
        statusHistory: [
          { id: 'h1', oldStatus: null, newStatus: 'DRAFT', changedBy: 'system', note: 'Application created', createdAt: '2026-07-16T08:00:00Z' },
          { id: 'h2', oldStatus: 'DRAFT', newStatus: 'SUBMITTED', changedBy: 'applicant', note: 'Application submitted', createdAt: '2026-07-18T14:30:00Z' },
        ],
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
          ],
        },
        statusHistory: [
          { id: 'h1', oldStatus: null, newStatus: 'DRAFT', changedBy: 'system', note: 'Application created', createdAt: '2026-07-15T08:00:00Z' },
          { id: 'h2', oldStatus: 'DRAFT', newStatus: 'SUBMITTED', changedBy: 'applicant', note: 'Application submitted', createdAt: '2026-07-17T09:00:00Z' },
          { id: 'h3', oldStatus: 'SUBMITTED', newStatus: 'UNDER_REVIEW', changedBy: 'admin_456', note: 'Started review', createdAt: '2026-07-20T11:00:00Z' },
          { id: 'h4', oldStatus: 'UNDER_REVIEW', newStatus: 'REJECTED', changedBy: 'admin_456', note: 'Application rejected - Aggregate too low', createdAt: '2026-08-10T16:00:00Z' },
        ],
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
          ],
        },
        statusHistory: [
          { id: 'h1', oldStatus: null, newStatus: 'DRAFT', changedBy: 'system', note: 'Application created', createdAt: '2026-07-17T08:00:00Z' },
          { id: 'h2', oldStatus: 'DRAFT', newStatus: 'SUBMITTED', changedBy: 'applicant', note: 'Application submitted', createdAt: '2026-07-19T11:00:00Z' },
          { id: 'h3', oldStatus: 'SUBMITTED', newStatus: 'UNDER_REVIEW', changedBy: 'admin_123', note: 'Started review - Documents verified', createdAt: '2026-07-22T09:00:00Z' },
        ],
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

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const data = getMockData(id || 'AES-2026-0341');
      setApplication(data);
      setLoading(false);
    }, 800);

    return () => window.clearTimeout(timer);
  }, [id]);

  const handleGenerateLetter = async () => {
    setActionLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setApplication((prev) =>
      prev ? { ...prev, admissionLetterUrl: '/uploads/admission-letters/admission-letter-AES-2026-0341.pdf' } : null,
    );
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
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success("Admission letter sent to applicant's email!");
    setActionLoading(false);
  };

  const handleUpdateStatus = async () => {
    if (!selectedStatus) return;
    setIsStatusUpdating(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setApplication((prev) =>
      prev
        ? {
            ...prev,
            status: selectedStatus as Application['status'],
            ...(selectedStatus === 'OFFERED' || selectedStatus === 'REJECTED'
              ? { decisionDate: new Date().toISOString() }
              : {}),
          }
        : null,
    );
    toast.success(`Status updated to ${selectedStatus}`);
    setStatusDialogOpen(false);
    setSelectedStatus('');
    setStatusNote('');
    setIsStatusUpdating(false);
  };

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
          <p className="mt-4 text-sm text-gray-500 font-medium">Loading application details...</p>
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-6 text-center">
        <XCircle className="h-16 w-16 text-gray-300 mb-4" />
        <h2 className="text-2xl font-semibold text-gray-700">Application Not Found</h2>
        <p className="text-gray-500 mt-2">The application you're looking for doesn't exist.</p>
        <Button onClick={() => navigate('/admin/applicants')} className="mt-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Applicants
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <Card className="border-0 shadow-sm bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardContent className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">  
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/admin/applicants')}
                className="h-10 w-10 rounded-full hover:bg-white/80 transition-all"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {application.firstName} {application.lastName}
                  </h1>
                  <StatusBadge status={application.status} size="lg" />
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm text-gray-500">
                  <span className="font-mono bg-white/80 px-2 py-0.5 rounded border border-gray-200/50">
                    {application.ref}
                  </span>
                  <span>•</span>
                  <span>{application.programChoice}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {application.submittedAt ? new Date(application.submittedAt).toLocaleDateString() : 'Not submitted'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                onClick={() => setStatusDialogOpen(true)}
                variant="outline"
                className="border-gray-300 hover:bg-white/80 transition-all"
              >
                <Clock className="mr-2 h-4 w-4" />
                Change Status
              </Button>
              <Button
                onClick={() => navigate('/admin/applicants')}
                variant="ghost"
                className="hover:bg-white/80 transition-all"
              >
                Back to List
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6">
        {application.status === 'OFFERED' && (
          <AdmissionLetterCard
            application={application}
            actionLoading={actionLoading}
            onGenerate={handleGenerateLetter}
            onDownload={handleDownloadLetter}
            onPreview={handlePreviewLetter}
            onPrint={handlePrintLetter}
            onSend={handleSendLetter}
          />
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PersonalInformationCard application={application} />
          <ContactInformationCard application={application} />
          <ProgramInformationCard application={application} />
          <EducationInformationCard application={application} />
          <StatusTimelineCard application={application} />
        </div>
      </div>

      <ChangeStatusDialog
        application={application}
        open={statusDialogOpen}
        onOpenChange={setStatusDialogOpen}
        selectedStatus={selectedStatus}
        onSelectStatus={setSelectedStatus}
        statusNote={statusNote}
        onStatusNoteChange={setStatusNote}
        isStatusUpdating={isStatusUpdating}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
};

export default ApplicationDetail;
