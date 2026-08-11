// src/pages/admin/Applications/index.tsx

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle,
  Clock,
  XCircle,
  FileText,
  TrendingUp,
  Search,
  Plus,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Eye
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import authService from '@/services/authService';
import type { User } from '@/types/auth';

// ============================================================
// TYPES
// ============================================================

interface Application {
  id: string;
  applicant: string;
  program: string;
  status: 'Under Review' | 'Approved' | 'Pending' | 'Rejected';
  submitted: string;
  programType: string;
}

// ============================================================
// MOCK DATA
// ============================================================

const APPLICATIONS_DATA: Application[] = [
  { id: 'APP-2026-101', applicant: 'Grace Mensah', program: 'Graduate Studies', status: 'Under Review', submitted: '2026-08-03', programType: 'POSTGRAD' },
  { id: 'APP-2026-102', applicant: 'Kwame Asante', program: 'Undergraduate Admission', status: 'Approved', submitted: '2026-07-28', programType: 'UNDERGRAD' },
  { id: 'APP-2026-103', applicant: 'Linda Owusu', program: 'Exchange Program', status: 'Pending', submitted: '2026-08-06', programType: 'EXCHANGE' },
  { id: 'APP-2026-104', applicant: 'Daniel Adu', program: 'Graduate Studies', status: 'Rejected', submitted: '2026-08-01', programType: 'POSTGRAD' },
  { id: 'APP-2026-105', applicant: 'Ama Nyarko', program: 'Undergraduate Admission', status: 'Approved', submitted: '2026-07-25', programType: 'UNDERGRAD' },
  { id: 'APP-2026-106', applicant: 'Kojo Boateng', program: 'Graduate Studies', status: 'Under Review', submitted: '2026-07-20', programType: 'POSTGRAD' },
  { id: 'APP-2026-107', applicant: 'Efua Mensah', program: 'Exchange Program', status: 'Pending', submitted: '2026-07-15', programType: 'EXCHANGE' },
];

// ============================================================
// STATUS CONFIGURATION
// ============================================================

const STATUS_CONFIG = {
  'Under Review': {
    label: 'Under Review',
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: TrendingUp
  },
  'Approved': {
    label: 'Approved',
    color: 'bg-green-50 text-green-700 border-green-200',
    icon: CheckCircle
  },
  'Pending': {
    label: 'Pending',
    color: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    icon: Clock
  },
  'Rejected': {
    label: 'Rejected',
    color: 'bg-red-50 text-red-700 border-red-200',
    icon: XCircle
  }
};

const colorClasses = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-green-50 text-green-600",
  yellow: "bg-yellow-50 text-yellow-600",
  red: "bg-red-50 text-red-600",
  purple: "bg-purple-50 text-purple-600",
  indigo: "bg-indigo-50 text-indigo-600"
};

interface StatusBadgeProps {
  status: Application['status'];
}

function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  return (
    <Badge variant="outline" className={`gap-1.5 font-normal ${config.color}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}

// ============================================================
// MAIN APPLICATIONS PAGE
// ============================================================

const Applications = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, [navigate]);

  // Filter applications based on search
  const filteredApplications = APPLICATIONS_DATA.filter(app =>
    app.applicant.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.program.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalApplications = filteredApplications.length;
  const totalPages = Math.ceil(totalApplications / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalApplications);
  const currentApplications = filteredApplications.slice(startIndex, endIndex);

  // Stats calculations
  const totalCount = APPLICATIONS_DATA.length;
  const approvedCount = APPLICATIONS_DATA.filter(a => a.status === 'Approved').length;
  const pendingCount = APPLICATIONS_DATA.filter(a => a.status === 'Pending').length;
  const underReviewCount = APPLICATIONS_DATA.filter(a => a.status === 'Under Review').length;
 

  const stats = [
    {
      title: "Total Applications",
      value: totalCount,
      subtitle: `${approvedCount} approved • ${pendingCount} pending`,
      icon: FileText,
      color: "blue"
    },
    {
      title: "Approved",
      value: approvedCount,
      subtitle: "Completed applications",
      icon: CheckCircle,
      color: "green"
    },
    {
      title: "Under Review",
      value: underReviewCount,
      subtitle: "In progress",
      icon: TrendingUp,
      color: "indigo"
    },
    {
      title: "Pending",
      value: pendingCount,
      subtitle: "Awaiting review",
      icon: Clock,
      color: "yellow"
    }
  ];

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

  // Generate page numbers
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

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-sm text-gray-500">Loading applications...</p>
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
            Applications
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Review application progress, manage statuses, and see recent submissions.
          </p>
          {user && (
            <p className="mt-1 text-xs text-gray-400">Logged in as {user.firstName} {user.lastName ?? ''}</p>
          )}
        </div>
        <button
          onClick={() => navigate('/admin/applications/new')}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          New Application
        </button>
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
                    <p className="text-xs text-gray-500 mt-0.5">{stat.subtitle}</p>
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
              <CardTitle>All Applications</CardTitle>
              <CardDescription>
                Complete list of all applications with their current status.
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
                  Type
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
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/admin/applications/${app.id}`)}
                  >
                    <TableCell className="font-mono text-sm text-blue-600">
                      {app.id}
                    </TableCell>
                    <TableCell className="font-medium text-gray-900">
                      {app.applicant}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {app.program}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={
                        app.programType === 'UNDERGRAD' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        app.programType === 'POSTGRAD' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                        'bg-gray-50 text-gray-600 border-gray-200'
                      }>
                        {app.programType}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm text-gray-500 flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-gray-400" />
                      {app.submitted}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={app.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-gray-400 hover:text-blue-600">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="py-8 text-center text-gray-500">
                    <div className="flex flex-col items-center gap-2">
                      <FileText className="h-8 w-8 text-gray-300" />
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
    </div>
  );
};

export default Applications;