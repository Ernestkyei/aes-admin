// src/pages/admin/applicants/index.tsx

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  Eye,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
  Search,
  Users,
  UserPlus,
  MoreVertical,
  Mail,
  Phone,
  Calendar,
  User,
  MapPin,
  Globe,
  AlertCircle
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// ⚠️ REMOVE: import authService from '@/services/authService';
// ⚠️ REMOVE: import type { User as AuthUser } from '@/types/auth';

// ============================================================
// TYPES
// ============================================================

interface Application {
  id: string;
  name: string;
  program: string;
  submitted: string;
  status: 'pending' | 'review' | 'approved' | 'rejected';
}

interface NewApplicant {
  name: string;
  program: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  nationality: string;
  address: string;
}

// ✅ Mock User for display
const MOCK_USER = {
  id: '1',
  firstName: 'Admin',
  lastName: 'User',
  email: 'admin@example.com',
  role: 'ADMIN'
};

// ============================================================
// MOCK DATA
// ============================================================

const APPLICANT_APPLICATIONS: Application[] = [
  {
    id: "AES-2026-0341",
    name: "Kwabena Osei",
    program: "BSc Computer Science",
    submitted: "2026-07-18",
    status: "pending"
  },
  {
    id: "AES-2026-0340",
    name: "Ama Serwaa Boateng",
    program: "BSc Nursing",
    submitted: "2026-07-18",
    status: "approved"
  },
  {
    id: "AES-2026-0339",
    name: "Yaw Mensah Darko",
    program: "BA Economics",
    submitted: "2026-07-17",
    status: "rejected"
  },
  {
    id: "AES-2026-0338",
    name: "Efua Adjei",
    program: "BSc Civil Engineering",
    submitted: "2026-07-17",
    status: "pending"
  },
  {
    id: "AES-2026-0337",
    name: "Kojo Antwi",
    program: "BSc Computer Science",
    submitted: "2026-07-16",
    status: "review"
  },
  {
    id: "AES-2026-0336",
    name: "Abena Owusu",
    program: "LLB Law",
    submitted: "2026-07-16",
    status: "approved"
  },
  {
    id: "AES-2026-0335",
    name: "Nana Yaw Asante",
    program: "BSc Pharmacy",
    submitted: "2026-07-15",
    status: "pending"
  }
];

// ============================================================
// STATUS META
// ============================================================

const STATUS_META = {
  pending: { label: "Pending", icon: Clock, color: "bg-amber-50 text-amber-700 border-amber-200" },
  review: { label: "In Review", icon: Eye, color: "bg-blue-50 text-blue-700 border-blue-200" },
  approved: { label: "Approved", icon: CheckCircle2, color: "bg-green-50 text-green-700 border-green-200" },
  rejected: { label: "Rejected", icon: XCircle, color: "bg-red-50 text-red-700 border-red-200" }
};

interface StatusBadgeProps {
  status: Application['status'];
}

function StatusBadge({ status }: StatusBadgeProps) {
  const meta = STATUS_META[status];
  const Icon = meta.icon;
  return (
    <Badge variant="outline" className={`gap-1.5 font-normal ${meta.color}`}>
      <Icon className="h-3 w-3" />
      {meta.label}
    </Badge>
  );
}

// ============================================================
// MAIN APPLICANT PAGE
// ============================================================

const Applicant = () => {
  const navigate = useNavigate();
  // ✅ Set mock user directly
  const [authUser] = useState(MOCK_USER);
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState<Application[]>(APPLICANT_APPLICATIONS);
  
  // Modal state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<NewApplicant>({
    name: '',
    program: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    nationality: '',
    address: '',
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');

  // ✅ SIMPLIFIED - No auth check, just load the page
  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  // Filter applications based on search
  const filteredApplications = applications.filter(app =>
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.program.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalApplications = filteredApplications.length;
  const totalPages = Math.ceil(totalApplications / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalApplications);
  const currentApplications = filteredApplications.slice(startIndex, endIndex);

  const pending = applications.filter((a) => a.status === "pending").length;
  const review = applications.filter((a) => a.status === "review").length;
  const approved = applications.filter((a) => a.status === "approved").length;
  const rejected = applications.filter((a) => a.status === "rejected").length;

  const stats = [
    { title: "Pending Review", value: pending, icon: Clock, color: "amber" },
    { title: "In Review", value: review, icon: Eye, color: "blue" },
    { title: "Approved", value: approved, icon: CheckCircle2, color: "green" },
    { title: "Rejected", value: rejected, icon: XCircle, color: "red" },
  ];

  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    amber: "bg-amber-50 text-amber-600",
    red: "bg-red-50 text-red-600",
  };

  // Pagination handlers
  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);
  const goToNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const goToPreviousPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newItemsPerPage = parseInt(e.target.value);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      const start = Math.max(1, currentPage - 2);
      const end = Math.min(totalPages, start + 4);
      
      if (start > 1) {
        pageNumbers.push(1);
        if (start > 2) pageNumbers.push('...');
      }
      
      for (let i = start; i <= end; i++) {
        pageNumbers.push(i);
      }
      
      if (end < totalPages) {
        if (end < totalPages - 1) pageNumbers.push('...');
        pageNumbers.push(totalPages);
      }
    }
    
    return pageNumbers;
  };

  // Modal handlers
  const handleOpenModal = () => {
    setFormData({
      name: '',
      program: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      nationality: '',
      address: '',
    });
    setFormErrors({});
    setDialogOpen(true);
  };

  const handleCloseModal = () => {
    setDialogOpen(false);
    setFormErrors({});
    setIsSubmitting(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, program: value }));
    if (formErrors.program) {
      setFormErrors(prev => ({ ...prev, program: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!formData.name) errors.name = 'Full name is required';
    if (!formData.program) errors.program = 'Program is required';
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.phone) errors.phone = 'Phone number is required';
    if (!formData.dateOfBirth) errors.dateOfBirth = 'Date of birth is required';
    if (!formData.nationality) errors.nationality = 'Nationality is required';
    if (!formData.address) errors.address = 'Address is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddApplicant = () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const newApplicant: Application = {
        id: `AES-${new Date().getFullYear()}-${String(applications.length + 1).padStart(4, '0')}`,
        name: formData.name.trim(),
        program: formData.program.trim(),
        submitted: new Date().toISOString().split('T')[0],
        status: 'pending',
      };

      setApplications((prev) => [newApplicant, ...prev]);
      setIsSubmitting(false);
      setDialogOpen(false);
      setCurrentPage(1);
      
      // Reset form
      setFormData({
        name: '',
        program: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        nationality: '',
        address: '',
      });
    }, 1000);
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-sm text-gray-500">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Welcome Section */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Welcome back, {authUser?.firstName || 'Admin'}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Here's where things stand with your applications for the 2026/2027 cycle.
          </p>
        </div>
        <Button
          onClick={handleOpenModal}
          className="inline-flex items-center gap-2 bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <UserPlus className="h-4 w-4" />
          Add Applicant
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border border-gray-200 shadow-none">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500">{stat.title}</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Applications Table */}
      <Card className="border border-gray-200 shadow-none">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Applications</CardTitle>
              <CardDescription>
                Manage and review all applicant submissions.
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search applications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-full sm:w-48 border-gray-200"
                />
              </div>
              <Badge variant="outline" className="border-gray-200 text-sm text-gray-600">
                {totalApplications} Total
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Reference
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Applicant
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Program
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Submitted
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Status
                </TableHead>
                <TableHead className="text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentApplications.length > 0 ? (
                currentApplications.map((app) => (
                  <TableRow
                    key={app.id}
                    className="cursor-pointer transition-colors hover:bg-gray-50"
                    onClick={() => navigate(`/admin/applicants/${app.id}`)}
                  >
                    <TableCell className="font-mono text-sm text-blue-600">
                      {app.id}
                    </TableCell>
                    <TableCell className="font-medium text-gray-900">
                      {app.name}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {app.program}
                    </TableCell>
                    <TableCell className="font-mono text-sm text-gray-500">
                      {app.submitted}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={app.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4 text-gray-400" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center text-gray-500">
                    <div className="flex flex-col items-center gap-2">
                      <Users className="h-8 w-8 text-gray-300" />
                      <p>No applications found</p>
                      <p className="text-sm text-gray-400">Try adjusting your search</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalApplications > 0 && (
            <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-4 sm:flex-row">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Showing</span>
                <span className="font-medium text-gray-700">{startIndex + 1}</span>
                <span>to</span>
                <span className="font-medium text-gray-700">{endIndex}</span>
                <span>of</span>
                <span className="font-medium text-gray-700">{totalApplications}</span>
                <span>entries</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>Show</span>
                  <select
                    value={itemsPerPage}
                    onChange={handleItemsPerPageChange}
                    className="h-8 rounded-md border border-gray-200 bg-white px-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                  </select>
                  <span>per page</span>
                </div>

                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 border-gray-200"
                    onClick={goToFirstPage}
                    disabled={currentPage === 1}
                  >
                    <ChevronsLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 border-gray-200"
                    onClick={goToPreviousPage}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>

                  {getPageNumbers().map((page, index) => (
                    typeof page === 'number' ? (
                      <Button
                        key={index}
                        variant={currentPage === page ? 'default' : 'outline'}
                        size="icon"
                        className={`h-8 w-8 ${
                          currentPage === page 
                            ? 'bg-blue-600 text-white hover:bg-blue-700' 
                            : 'border-gray-200 hover:bg-gray-50'
                        }`}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </Button>
                    ) : (
                      <span key={index} className="px-1 text-gray-400">
                        {page}
                      </span>
                    )
                  ))}

                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 border-gray-200"
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 border-gray-200"
                    onClick={goToLastPage}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronsRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Applicant Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-white border border-gray-200 shadow-2xl">
          <DialogHeader className="bg-white">
            <DialogTitle className="text-2xl font-bold flex items-center gap-2 text-gray-900">
              <UserPlus className="h-6 w-6 text-blue-600" />
              Add New Applicant
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              Fill in the applicant's details to create a new record.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-5 py-4 bg-white">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-1 text-gray-700 font-medium">
                Full Name <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  id="name"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`pl-9 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 ${
                    formErrors.name ? 'border-red-500 focus:border-red-500' : ''
                  }`}
                />
              </div>
              {formErrors.name && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {formErrors.name}
                </p>
              )}
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-1 text-gray-700 font-medium">
                  Email <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`pl-9 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 ${
                      formErrors.email ? 'border-red-500 focus:border-red-500' : ''
                    }`}
                  />
                </div>
                {formErrors.email && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {formErrors.email}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-1 text-gray-700 font-medium">
                  Phone Number <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`pl-9 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 ${
                      formErrors.phone ? 'border-red-500 focus:border-red-500' : ''
                    }`}
                  />
                </div>
                {formErrors.phone && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {formErrors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Date of Birth and Nationality */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth" className="flex items-center gap-1 text-gray-700 font-medium">
                  Date of Birth <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className={`pl-9 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 ${
                      formErrors.dateOfBirth ? 'border-red-500 focus:border-red-500' : ''
                    }`}
                  />
                </div>
                {formErrors.dateOfBirth && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {formErrors.dateOfBirth}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="nationality" className="flex items-center gap-1 text-gray-700 font-medium">
                  Nationality <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    id="nationality"
                    name="nationality"
                    placeholder="Enter nationality"
                    value={formData.nationality}
                    onChange={handleInputChange}
                    className={`pl-9 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 ${
                      formErrors.nationality ? 'border-red-500 focus:border-red-500' : ''
                    }`}
                  />
                </div>
                {formErrors.nationality && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {formErrors.nationality}
                  </p>
                )}
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Label htmlFor="address" className="flex items-center gap-1 text-gray-700 font-medium">
                Address <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="address"
                  name="address"
                  placeholder="Enter full address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={`pl-9 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 ${
                    formErrors.address ? 'border-red-500 focus:border-red-500' : ''
                  }`}
                />
              </div>
              {formErrors.address && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {formErrors.address}
                </p>
              )}
            </div>

            {/* Program */}
            <div className="space-y-2">
              <Label htmlFor="program" className="flex items-center gap-1 text-gray-700 font-medium">
                Program <span className="text-red-500">*</span>
              </Label>
              <select
                id="program"
                value={formData.program}
                onChange={(e) => handleSelectChange(e.target.value)}
                className={`w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${
                  formErrors.program ? 'border-red-500' : ''
                }`}
              >
                <option value="">Select a program</option>
                <option value="BSc Computer Science">BSc Computer Science</option>
                <option value="BSc Nursing">BSc Nursing</option>
                <option value="BA Economics">BA Economics</option>
                <option value="BSc Civil Engineering">BSc Civil Engineering</option>
                <option value="LLB Law">LLB Law</option>
                <option value="BSc Pharmacy">BSc Pharmacy</option>
                <option value="BSc Information Technology">BSc Information Technology</option>
              </select>
              {formErrors.program && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {formErrors.program}
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="bg-white border-t border-gray-100 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseModal}
              disabled={isSubmitting}
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddApplicant}
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isSubmitting ? (
                <>
                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                  Adding...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Add Applicant
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Applicant;