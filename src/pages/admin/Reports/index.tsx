// src/pages/admin/Reports/index.tsx

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle, 
  Clock, 
  XCircle, 
  DollarSign,
  FileText,
  Download,
  Printer,
  TrendingUp,
  UserCheck,
  ChevronDown,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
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

interface SubscriptionPayment {
  reference: string;
  applicant: string;
  type: 'UNDERGRAD' | 'POSTGRAD';
  amount: number;
  accessCode: string;
  date: string;
  status: 'Paid' | 'Pending' | 'Failed';
  academicYear: string;
}

// ============================================================
// PAYMENT DATA (MULTIPLE ACADEMIC YEARS)
// ============================================================

const SUBSCRIPTION_PAYMENTS: SubscriptionPayment[] = [
  // 2025/2026 Cycle
  {
    reference: "TXN-77310",
    applicant: "Kwabena Osei",
    type: "UNDERGRAD",
    amount: 180.00,
    accessCode: "204815",
    date: "2025-08-01",
    status: "Paid",
    academicYear: "2025/2026"
  },
  {
    reference: "TXN-77298",
    applicant: "Adwoa Frimpong",
    type: "UNDERGRAD",
    amount: 180.00,
    accessCode: "660123",
    date: "2025-07-28",
    status: "Paid",
    academicYear: "2025/2026"
  },
  {
    reference: "TXN-77270",
    applicant: "Kofi Boateng",
    type: "POSTGRAD",
    amount: 280.00,
    accessCode: "331904",
    date: "2025-07-19",
    status: "Paid",
    academicYear: "2025/2026"
  },
  // 2024/2025 Cycle (Sample data)
  {
    reference: "TXN-77150",
    applicant: "Ama Serwaa",
    type: "UNDERGRAD",
    amount: 160.00,
    accessCode: "987654",
    date: "2024-08-15",
    status: "Paid",
    academicYear: "2024/2025"
  },
  {
    reference: "TXN-77145",
    applicant: "Yaw Mensah",
    type: "POSTGRAD",
    amount: 260.00,
    accessCode: "123456",
    date: "2024-08-10",
    status: "Paid",
    academicYear: "2024/2025"
  },
  {
    reference: "TXN-77140",
    applicant: "Efua Adjei",
    type: "UNDERGRAD",
    amount: 160.00,
    accessCode: "789012",
    date: "2024-08-05",
    status: "Pending",
    academicYear: "2024/2025"
  },
  // 2023/2024 Cycle (Sample data)
  {
    reference: "TXN-77020",
    applicant: "Kojo Antwi",
    type: "UNDERGRAD",
    amount: 150.00,
    accessCode: "345678",
    date: "2023-07-20",
    status: "Paid",
    academicYear: "2023/2024"
  },
  {
    reference: "TXN-77015",
    applicant: "Abena Owusu",
    type: "POSTGRAD",
    amount: 250.00,
    accessCode: "901234",
    date: "2023-07-15",
    status: "Failed",
    academicYear: "2023/2024"
  }
];

// ============================================================
// STATUS CONFIGURATION
// ============================================================

const statusConfig = {
  Paid: { 
    label: "Paid", 
    color: "bg-green-50 text-green-700 border-green-200",
    icon: CheckCircle
  },
  Pending: { 
    label: "Pending", 
    color: "bg-yellow-50 text-yellow-700 border-yellow-200",
    icon: Clock
  },
  Failed: { 
    label: "Failed", 
    color: "bg-red-50 text-red-700 border-red-200",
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

// Get unique academic years
const academicYears = [...new Set(SUBSCRIPTION_PAYMENTS.map(p => p.academicYear))].sort().reverse();

// ============================================================
// MAIN REPORT PAGE
// ============================================================

const Report = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState<string>(academicYears[0] || '2025/2026');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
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

  // Filter payments by selected academic year and search
  const filteredPayments = SUBSCRIPTION_PAYMENTS.filter(
    p => p.academicYear === selectedYear
  ).filter(p =>
    p.applicant.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.reference.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalTransactions = filteredPayments.length;
  const totalPages = Math.ceil(totalTransactions / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalTransactions);
  const currentPayments = filteredPayments.slice(startIndex, endIndex);

  // Calculate payment statistics for filtered data
  const successfulPayments = filteredPayments.filter(p => p.status === 'Paid');
  const pendingPayments = filteredPayments.filter(p => p.status === 'Pending');
  const failedPayments = filteredPayments.filter(p => p.status === 'Failed');
  
  const totalCollected = successfulPayments.reduce((sum, p) => sum + p.amount, 0);
  const successRate = totalTransactions > 0 ? Math.round((successfulPayments.length / totalTransactions) * 100) : 0;

  // Program statistics for filtered data
  const undergradPayments = successfulPayments.filter(p => p.type === 'UNDERGRAD');
  const postgradPayments = successfulPayments.filter(p => p.type === 'POSTGRAD');

  // 4 Important Stats Cards
  const stats = [
    {
      title: "Total Revenue",
      value: `GHS ${totalCollected.toFixed(2)}`,
      subtitle: `${successfulPayments.length} successful payments`,
      icon: DollarSign,
      color: "green",
      trend: `${successRate}% success rate`
    },
    {
      title: "Total Transactions",
      value: totalTransactions,
      subtitle: `${successfulPayments.length} paid • ${pendingPayments.length} pending • ${failedPayments.length} failed`,
      icon: FileText,
      color: "blue",
      trend: "All transactions"
    },
    {
      title: "Active Subscriptions",
      value: successfulPayments.length,
      subtitle: `${undergradPayments.length} UG • ${postgradPayments.length} PG`,
      icon: UserCheck,
      color: "purple",
      trend: "Access codes issued"
    },
    {
      title: "Success Rate",
      value: `${successRate}%`,
      subtitle: `${successfulPayments.length}/${totalTransactions} transactions successful`,
      icon: TrendingUp,
      color: "indigo",
      trend: successRate >= 80 ? 'Excellent' : successRate >= 50 ? 'Average' : 'Needs improvement'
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

  const handleDownloadReport = () => {
    const headers = ['Reference', 'Applicant', 'Type', 'Amount', 'Access Code', 'Date', 'Status', 'Academic Year'];
    const rows = filteredPayments.map(p => [
      p.reference,
      p.applicant,
      p.type,
      p.amount.toFixed(2),
      p.accessCode,
      p.date,
      p.status,
      p.academicYear
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payment-report-${selectedYear}-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handlePrintReport = () => {
    window.print();
  };

  const handleYearSelect = (year: string) => {
    setSelectedYear(year);
    setIsDropdownOpen(false);
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-sm text-gray-500">Loading report...</p>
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
            Payment Report
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Comprehensive payment analytics for the application cycle.
          </p>
          {user && (
            <p className="mt-1 text-xs text-gray-400">Logged in as {user.firstName} {user.lastName ?? ''}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {/* Custom Academic Year Dropdown */}
          <div className="relative w-48">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-md px-3 py-2 text-sm hover:border-gray-300 transition-colors"
            >
              <span className="font-medium">{selectedYear}</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {isDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                {academicYears.map((year) => (
                  <button
                    key={year}
                    onClick={() => handleYearSelect(year)}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${
                      selectedYear === year ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'
                    }`}
                  >
                    {year} Cycle
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <Button variant="outline" onClick={handlePrintReport} className="flex items-center gap-2">
            <Printer className="h-4 w-4" />
            Print
          </Button>
          <Button onClick={handleDownloadReport} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white">
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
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
                  <div className="flex flex-col items-end">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`text-xs font-medium mt-1 ${
                      stat.trend.includes('Excellent') ? 'text-green-600' : 
                      stat.trend.includes('Average') ? 'text-yellow-600' : 
                      'text-blue-600'
                    }`}>
                      {stat.trend}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Transactions Table */}
      <Card className="border border-gray-200 shadow-none">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Transaction Details</CardTitle>
              <CardDescription>
                Complete payment history for the {selectedYear} application cycle.
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-full sm:w-48 border-gray-200"
                />
              </div>
              <Badge variant="outline" className="border-gray-200 text-sm text-gray-600">
                {totalTransactions} Transactions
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
                  Type
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Amount
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Access Code
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Date
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentPayments.length > 0 ? (
                currentPayments.map((payment) => {
                  const StatusIcon = statusConfig[payment.status].icon;
                  return (
                    <TableRow key={payment.reference} className="hover:bg-gray-50 transition-colors">
                      <TableCell className="font-mono text-sm text-blue-600">
                        {payment.reference}
                      </TableCell>
                      <TableCell className="font-medium text-gray-900">
                        {payment.applicant}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={payment.type === 'UNDERGRAD' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-purple-50 text-purple-700 border-purple-200'}>
                          {payment.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-semibold">
                        GHS {payment.amount.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-gray-50 font-mono text-sm">
                          {payment.accessCode}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono text-sm text-gray-500">
                        {payment.date}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`${statusConfig[payment.status].color} border flex items-center gap-1`}>
                          <StatusIcon className="h-3 w-3" />
                          {payment.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="py-8 text-center text-gray-500">
                    <div className="flex flex-col items-center gap-2">
                      <FileText className="h-8 w-8 text-gray-300" />
                      <p>No transactions found</p>
                      <p className="text-sm text-gray-400">Try adjusting your search or selecting a different year</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalTransactions > 0 && (
            <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-4 sm:flex-row">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Showing</span>
                <span className="font-medium text-gray-700">{startIndex + 1}</span>
                <span>to</span>
                <span className="font-medium text-gray-700">{endIndex}</span>
                <span>of</span>
                <span className="font-medium text-gray-700">{totalTransactions}</span>
                <span>transactions</span>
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

export default Report;