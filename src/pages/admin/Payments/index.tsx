// src/pages/admin/Payments/index.tsx

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle,
  Clock,
  XCircle,
  DollarSign,
  CreditCard,
  Search,
  Plus,
  MoreVertical,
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

interface Payment {
  id: string;
  applicant: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed';
  date: string;
  method: string;
  reference: string;
}

// ============================================================
// MOCK DATA
// ============================================================

const PAYMENTS_DATA: Payment[] = [
  { id: 'PAY-2026-010', applicant: 'Daniel Adu', amount: 420, status: 'Completed', date: '2026-08-05', method: 'Mobile Money', reference: 'TXN-77315' },
  { id: 'PAY-2026-011', applicant: 'Ama Nyarko', amount: 250, status: 'Pending', date: '2026-08-07', method: 'Bank Transfer', reference: 'TXN-77316' },
  { id: 'PAY-2026-012', applicant: 'Kojo Boateng', amount: 180, status: 'Completed', date: '2026-08-01', method: 'Credit Card', reference: 'TXN-77317' },
  { id: 'PAY-2026-013', applicant: 'Efua Mensah', amount: 320, status: 'Completed', date: '2026-07-28', method: 'Mobile Money', reference: 'TXN-77318' },
  { id: 'PAY-2026-014', applicant: 'Kwame Asante', amount: 280, status: 'Failed', date: '2026-07-25', method: 'Credit Card', reference: 'TXN-77319' },
  { id: 'PAY-2026-015', applicant: 'Abena Ofori', amount: 150, status: 'Pending', date: '2026-07-22', method: 'Bank Transfer', reference: 'TXN-77320' },
  { id: 'PAY-2026-016', applicant: 'Yaw Agyeman', amount: 200, status: 'Completed', date: '2026-07-20', method: 'Mobile Money', reference: 'TXN-77321' },
];

// ============================================================
// STATUS CONFIGURATION
// ============================================================

const STATUS_CONFIG = {
  Completed: {
    label: 'Completed',
    color: 'bg-green-50 text-green-700 border-green-200',
    icon: CheckCircle
  },
  Pending: {
    label: 'Pending',
    color: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    icon: Clock
  },
  Failed: {
    label: 'Failed',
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
  status: Payment['status'];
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
// MAIN PAYMENTS PAGE
// ============================================================

const Payments = () => {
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

  // Filter payments based on search
  const filteredPayments = PAYMENTS_DATA.filter(payment =>
    payment.applicant.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.reference.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalPayments = filteredPayments.length;
  const totalPages = Math.ceil(totalPayments / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalPayments);
  const currentPayments = filteredPayments.slice(startIndex, endIndex);

  // Stats calculations
  const totalCollected = PAYMENTS_DATA
    .filter(p => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);
  
  const pendingCount = PAYMENTS_DATA.filter(p => p.status === 'Pending').length;
  const failedCount = PAYMENTS_DATA.filter(p => p.status === 'Failed').length;
  const completedCount = PAYMENTS_DATA.filter(p => p.status === 'Completed').length;

  const stats = [
    {
      title: "Total Collected",
      value: `GHS ${totalCollected.toFixed(2)}`,
      subtitle: `${completedCount} successful payments`,
      icon: DollarSign,
      color: "green"
    },
    {
      title: "Pending Payments",
      value: pendingCount,
      subtitle: "Awaiting confirmation",
      icon: Clock,
      color: "yellow"
    },
    {
      title: "Failed Payments",
      value: failedCount,
      subtitle: "Require attention",
      icon: XCircle,
      color: "red"
    },
    {
      title: "Total Transactions",
      value: PAYMENTS_DATA.length,
      subtitle: "All time payments",
      icon: CreditCard,
      color: "blue"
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
          <p className="mt-4 text-sm text-gray-500">Loading payments...</p>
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
            Payments
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Track transactions and confirm the status of admission payments.
          </p>
          {user && (
            <p className="mt-1 text-xs text-gray-400">Logged in as {user.firstName} {user.lastName ?? ''}</p>
          )}
        </div>
        <button
          onClick={() => navigate('/admin/payments/new')}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Add Payment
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

      {/* Payments Table */}
      <Card className="border border-gray-200 shadow-none">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Payment Transactions</CardTitle>
              <CardDescription>
                Complete history of all payment transactions.
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search payments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-full sm:w-48 border-gray-200"
                />
              </div>
              <Badge variant="outline" className="border-gray-200 text-sm text-gray-600">
                {totalPayments} Total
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
                  Amount
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Method
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Date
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
              {currentPayments.length > 0 ? (
                currentPayments.map((payment) => (
                  <TableRow
                    key={payment.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <TableCell className="font-mono text-sm text-blue-600">
                      {payment.reference}
                    </TableCell>
                    <TableCell className="font-medium text-gray-900">
                      {payment.applicant}
                    </TableCell>
                    <TableCell className="font-semibold">
                      GHS {payment.amount.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-gray-50 text-gray-600 border-gray-200 font-normal">
                        {payment.method}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm text-gray-500">
                      {payment.date}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={payment.status} />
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
                  <TableCell colSpan={7} className="py-8 text-center text-gray-500">
                    <div className="flex flex-col items-center gap-2">
                      <CreditCard className="h-8 w-8 text-gray-300" />
                      <p>No payments found</p>
                      <p className="text-sm text-gray-400">Try adjusting your search</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalPayments > 0 && (
            <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-4 sm:flex-row">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Showing</span>
                <span className="font-medium text-gray-700">{startIndex + 1}</span>
                <span>to</span>
                <span className="font-medium text-gray-700">{endIndex}</span>
                <span>of</span>
                <span className="font-medium text-gray-700">{totalPayments}</span>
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

export default Payments;