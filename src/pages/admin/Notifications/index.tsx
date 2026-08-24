// src/pages/admin/Notifications/index.tsx

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCircle,
  Clock,
  FileText,
  CreditCard,
  Settings,
  AlertCircle,
  Calendar,
  Mail,
  Check,
  Trash2,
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

interface Notification {
  id: number;
  title: string;
  details: string;
  time: string;
  type: 'application' | 'payment' | 'profile' | 'system' | 'reminder';
  read: boolean;
  isNew: boolean;
  timestamp: string;
}

// ============================================================
// MOCK DATA
// ============================================================

const NOTIFICATIONS_DATA: Notification[] = [
  { 
    id: 1, 
    title: 'New Application Submitted', 
    details: 'Kwame Asante submitted a new application for BSc Computer Science.',
    time: '2 minutes ago',
    type: 'application',
    read: false,
    isNew: true,
    timestamp: '2026-08-11T09:30:00'
  },
  { 
    id: 2, 
    title: 'Payment Verified', 
    details: 'Ama Nyarko completed her payment of GHS 180.00 for the 2025/2026 cycle.',
    time: '1 hour ago',
    type: 'payment',
    read: false,
    isNew: true,
    timestamp: '2026-08-11T08:15:00'
  },
  { 
    id: 3, 
    title: 'Profile Updated', 
    details: 'Admin profile information was successfully changed.',
    time: 'Yesterday',
    type: 'profile',
    read: true,
    isNew: false,
    timestamp: '2026-08-10T14:20:00'
  },
  { 
    id: 4, 
    title: 'Access Code Issued', 
    details: 'Access code 204815 was issued to Kwabena Osei for the 2025/2026 cycle.',
    time: '2 days ago',
    type: 'system',
    read: true,
    isNew: false,
    timestamp: '2026-08-09T11:45:00'
  },
  { 
    id: 5, 
    title: 'Application Deadline Reminder', 
    details: 'The application deadline for the 2025/2026 cycle is approaching.',
    time: '3 days ago',
    type: 'reminder',
    read: false,
    isNew: false,
    timestamp: '2026-08-08T16:00:00'
  },
  { 
    id: 6, 
    title: 'New Applicant Registered', 
    details: 'A new applicant, Daniel Adu, has registered for the 2026/2027 cycle.',
    time: '4 days ago',
    type: 'application',
    read: true,
    isNew: false,
    timestamp: '2026-08-07T10:00:00'
  }
];

// ============================================================
// NOTIFICATION CONFIG
// ============================================================

const NOTIFICATION_CONFIG = {
  application: {
    label: 'Application',
    icon: FileText,
    color: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  payment: {
    label: 'Payment',
    icon: CreditCard,
    color: 'bg-green-50 text-green-700 border-green-200'
  },
  profile: {
    label: 'Profile',
    icon: Settings,
    color: 'bg-purple-50 text-purple-700 border-purple-200'
  },
  system: {
    label: 'System',
    icon: AlertCircle,
    color: 'bg-orange-50 text-orange-700 border-orange-200'
  },
  reminder: {
    label: 'Reminder',
    icon: Calendar,
    color: 'bg-yellow-50 text-yellow-700 border-yellow-200'
  }
};

const colorClasses = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-green-50 text-green-600",
  yellow: "bg-yellow-50 text-yellow-600",
  red: "bg-red-50 text-red-600",
  purple: "bg-purple-50 text-purple-600",
  indigo: "bg-indigo-50 text-indigo-600",
  orange: "bg-orange-50 text-orange-600"
};

interface TypeBadgeProps {
  type: Notification['type'];
}

function TypeBadge({ type }: TypeBadgeProps) {
  const config = NOTIFICATION_CONFIG[type];
  const Icon = config.icon;
  return (
    <Badge variant="outline" className={`gap-1.5 font-normal ${config.color}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}

interface StatusBadgeProps {
  read: boolean;
  isNew: boolean;
}

function StatusBadge({ read, isNew }: StatusBadgeProps) {
  if (isNew) {
    return (
      <Badge className="bg-indigo-500 text-white text-xs px-2 py-0.5">
        New
      </Badge>
    );
  }
  if (!read) {
    return (
      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs px-2 py-0.5">
        Unread
      </Badge>
    );
  }
  return (
    <Badge variant="outline" className="bg-gray-50 text-gray-500 border-gray-200 text-xs px-2 py-0.5">
      Read
    </Badge>
  );
}

// ============================================================
// MAIN NOTIFICATIONS PAGE
// ============================================================

const Notifications = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  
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

  // Filter notifications based on search and filter
  const filteredNotifications = notifications.filter(notification => {
    // Search filter
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.details.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Status filter
    if (filter === 'unread' && notification.read) return false;
    if (filter === 'read' && !notification.read) return false;
    
    return matchesSearch;
  });

  // Sort by newest first (by timestamp)
  const sortedNotifications = [...filteredNotifications].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  // Pagination calculations
  const totalNotifications = sortedNotifications.length;
  const totalPages = Math.ceil(totalNotifications / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalNotifications);
  const currentNotifications = sortedNotifications.slice(startIndex, endIndex);

  // Stats calculations
  const totalUnread = notifications.filter(n => !n.read).length;
  const totalNew = notifications.filter(n => n.isNew).length;
  const totalRead = notifications.filter(n => n.read).length;

  const stats = [
    {
      title: "Total Notifications",
      value: notifications.length,
      subtitle: "All time",
      icon: Bell,
      color: "blue"
    },
    {
      title: "Unread",
      value: totalUnread,
      subtitle: "Need attention",
      icon: Clock,
      color: "yellow"
    },
    {
      title: "New",
      value: totalNew,
      subtitle: "Recent alerts",
      icon: Mail,
      color: "indigo"
    },
    {
      title: "Read",
      value: totalRead,
      subtitle: "Already viewed",
      icon: CheckCircle,
      color: "green"
    }
  ];

  // Handlers
  const handleMarkAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(n => 
        n.id === id ? { ...n, read: true, isNew: false } : n
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev =>
      prev.map(n => ({ ...n, read: true, isNew: false }))
    );
  };

  const handleDelete = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleBulkDelete = () => {
    // Delete all read notifications
    setNotifications(prev => prev.filter(n => !n.read));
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
          <p className="mt-4 text-sm text-gray-500">Loading notifications...</p>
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
            Notifications
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Review your latest alerts and administrative updates.
          </p>
          {user && (
            <p className="mt-1 text-xs text-gray-400">Logged in as {user.firstName} {user.lastName ?? ''}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {totalUnread > 0 && (
            <Button
              variant="outline"
              onClick={handleMarkAllAsRead}
              className="flex items-center gap-2 border-indigo-200 text-indigo-600 hover:bg-indigo-50"
            >
              <Check className="h-4 w-4" />
              Mark all as read
            </Button>
          )}
          {totalRead > 0 && (
            <Button
              variant="outline"
              onClick={handleBulkDelete}
              className="flex items-center gap-2 border-red-200 text-red-600 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
              Clear read
            </Button>
          )}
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
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Notifications Table */}
      <Card className="border border-gray-200 shadow-none">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>All Notifications</CardTitle>
              <CardDescription>
                Complete list of all notifications and alerts.
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search notifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-full sm:w-48 border-gray-200"
                />
              </div>
              <div className="flex gap-1">
                <Button
                  variant={filter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter('all')}
                  className={filter === 'all' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                >
                  All
                </Button>
                <Button
                  variant={filter === 'unread' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter('unread')}
                  className={filter === 'unread' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                >
                  Unread
                </Button>
                <Button
                  variant={filter === 'read' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter('read')}
                  className={filter === 'read' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                >
                  Read
                </Button>
              </div>
              <Badge variant="outline" className="border-gray-200 text-sm text-gray-600">
                {totalNotifications} Total
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Notification
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Type
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Time
                </TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Status
                </TableHead>
                <TableHead className="text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentNotifications.length > 0 ? (
                currentNotifications.map((notification) => (
                  <TableRow
                    key={notification.id}
                    className={`transition-colors ${
                      !notification.read ? 'bg-blue-50/30 hover:bg-blue-50/50' : 'hover:bg-gray-50'
                    } ${notification.isNew ? 'border-l-4 border-l-indigo-500' : ''}`}
                  >
                    <TableCell>
                      <div>
                        <p className={`font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-600'}`}>
                          {notification.title}
                        </p>
                        <p className="text-sm text-gray-500 mt-0.5">{notification.details}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <TypeBadge type={notification.type} />
                    </TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {notification.time}
                    </TableCell>
                    <TableCell>
                      <StatusBadge read={notification.read} isNew={notification.isNew} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {!notification.read && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="h-8 px-2 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(notification.id)}
                          className="h-8 px-2 text-gray-400 hover:text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="py-8 text-center text-gray-500">
                    <div className="flex flex-col items-center gap-2">
                      <Bell className="h-8 w-8 text-gray-300" />
                      <p>No notifications found</p>
                      <p className="text-sm text-gray-400">
                        {searchTerm ? 'Try adjusting your search' : 'All caught up!'}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalNotifications > 0 && (
            <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-4 sm:flex-row">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Showing</span>
                <span className="font-medium text-gray-700">{startIndex + 1}</span>
                <span>to</span>
                <span className="font-medium text-gray-700">{endIndex}</span>
                <span>of</span>
                <span className="font-medium text-gray-700">{totalNotifications}</span>
                <span>notifications</span>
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

export default Notifications;