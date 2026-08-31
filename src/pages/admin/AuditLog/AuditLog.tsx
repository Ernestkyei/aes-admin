// src/pages/admin/AuditLog.tsx
import { useEffect, useState } from 'react';
import { 
  Search, 
  Download, 
  Eye,
  FileText,
  Users,
  CreditCard,
  CheckCircle,
  XCircle,
  Activity,
  User
} from 'lucide-react';
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AuditLogEntry {
  id: string;
  userId: string;
  userEmail: string;
  userRole: string;
  action: string;
  resourceType: string;
  resourceId: string;
  oldValues: any;
  newValues: any;
  details: string;
  ipAddress: string;
  userAgent: string;
  success: boolean;
  errorMessage: string;
  createdAt: string;
}

// Badge variant type from shadcn/ui
type BadgeVariant = "default" | "secondary" | "destructive" | "outline" | "link" | "ghost";

const AuditLog = () => {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState('all');
  const [filterResource, setFilterResource] = useState('all');
  const [selectedLog, setSelectedLog] = useState<AuditLogEntry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Sample data - replace with API call
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const sampleLogs: AuditLogEntry[] = [
          {
            id: '1',
            userId: 'user_123',
            userEmail: 'admin@example.com',
            userRole: 'ADMIN',
            action: 'APPROVE',
            resourceType: 'APPLICATION',
            resourceId: 'app_456',
            oldValues: { status: 'SUBMITTED' },
            newValues: { status: 'APPROVED' },
            details: 'Approved based on excellent academic record',
            ipAddress: '192.168.1.100',
            userAgent: 'Mozilla/5.0...',
            success: true,
            errorMessage: '',
            createdAt: '2026-08-31T10:30:00.000Z'
          },
          {
            id: '2',
            userId: 'user_123',
            userEmail: 'admin@example.com',
            userRole: 'ADMIN',
            action: 'REJECT',
            resourceType: 'APPLICATION',
            resourceId: 'app_789',
            oldValues: { status: 'SUBMITTED' },
            newValues: { status: 'REJECTED' },
            details: 'Application did not meet requirements',
            ipAddress: '192.168.1.100',
            userAgent: 'Mozilla/5.0...',
            success: true,
            errorMessage: '',
            createdAt: '2026-08-31T09:15:00.000Z'
          },
          {
            id: '3',
            userId: 'user_123',
            userEmail: 'admin@example.com',
            userRole: 'ADMIN',
            action: 'LOGIN',
            resourceType: 'USER',
            resourceId: 'user_123',
            oldValues: null,
            newValues: null,
            details: 'Admin logged in',
            ipAddress: '192.168.1.100',
            userAgent: 'Mozilla/5.0...',
            success: true,
            errorMessage: '',
            createdAt: '2026-08-31T08:00:00.000Z'
          },
          {
            id: '4',
            userId: 'user_123',
            userEmail: 'admin@example.com',
            userRole: 'ADMIN',
            action: 'UPDATE',
            resourceType: 'APPLICATION',
            resourceId: 'app_456',
            oldValues: { status: 'APPROVED' },
            newValues: { status: 'UNDER_REVIEW' },
            details: 'Reopened application for review',
            ipAddress: '192.168.1.100',
            userAgent: 'Mozilla/5.0...',
            success: true,
            errorMessage: '',
            createdAt: '2026-08-30T16:45:00.000Z'
          },
          {
            id: '5',
            userId: 'user_123',
            userEmail: 'admin@example.com',
            userRole: 'ADMIN',
            action: 'DELETE',
            resourceType: 'DOCUMENT',
            resourceId: 'doc_789',
            oldValues: { name: 'Transcript.pdf' },
            newValues: null,
            details: 'Deleted outdated document',
            ipAddress: '192.168.1.100',
            userAgent: 'Mozilla/5.0...',
            success: false,
            errorMessage: 'Document not found',
            createdAt: '2026-08-30T14:20:00.000Z'
          }
        ];
        
        setLogs(sampleLogs);
      } catch (error) {
        console.error('Failed to fetch audit logs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  // Get action badge variant - using only valid shadcn Badge variants
  const getActionVariant = (action: string): BadgeVariant => {
    const variants: Record<string, BadgeVariant> = {
      'APPROVE': 'default',      // Blue
      'REJECT': 'destructive',   // Red
      'UPDATE': 'secondary',     // Gray
      'DELETE': 'destructive',   // Red
      'LOGIN': 'outline',        // Border only
      'VIEW': 'secondary',       // Gray
      'CREATE': 'default',       // Blue
    };
    return variants[action] || 'secondary';
  };

  // Get custom color class for action badges (since we can't use custom variants)
  const getActionColorClass = (action: string): string => {
    const colors: Record<string, string> = {
      'APPROVE': 'bg-green-100 text-green-700 hover:bg-green-200 border-green-200',
      'REJECT': 'bg-red-100 text-red-700 hover:bg-red-200 border-red-200',
      'UPDATE': 'bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200',
      'DELETE': 'bg-red-100 text-red-700 hover:bg-red-200 border-red-200',
      'LOGIN': 'bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-200',
      'VIEW': 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-200',
      'CREATE': 'bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200',
    };
    return colors[action] || 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-200';
  };

  // Get resource icon
  const getResourceIcon = (type: string) => {
    switch(type) {
      case 'APPLICATION': return <FileText className="h-4 w-4" />;
      case 'USER': return <Users className="h-4 w-4" />;
      case 'PAYMENT': return <CreditCard className="h-4 w-4" />;
      case 'DOCUMENT': return <FileText className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  // Format date
  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Filter logs
  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.userEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.resourceId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAction = filterAction === 'all' || log.action === filterAction;
    const matchesResource = filterResource === 'all' || log.resourceType === filterResource;
    
    return matchesSearch && matchesAction && matchesResource;
  });

  // Get unique actions and resources for filters
  const uniqueActions = [...new Set(logs.map(log => log.action))];
  const uniqueResources = [...new Set(logs.map(log => log.resourceType))];

  // Stats
  const totalActivities = filteredLogs.length;
  const successfulActivities = filteredLogs.filter(l => l.success).length;
  const failedActivities = filteredLogs.filter(l => !l.success).length;
  const uniqueUsers = new Set(filteredLogs.map(l => l.userEmail)).size;

  // Open modal with log details
  const handleViewDetails = (log: AuditLogEntry) => {
    setSelectedLog(log);
    setIsModalOpen(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1F3A5F] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading audit logs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Audit Log</h2>
        <p className="text-gray-600 mt-1">
          Track all activities performed on the system
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Total Activities</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{totalActivities}</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Activity className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Successful</p>
                <p className="text-2xl font-bold text-green-600 mt-1">{successfulActivities}</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                <CheckCircle className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Failed</p>
                <p className="text-2xl font-bold text-red-600 mt-1">{failedActivities}</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                <XCircle className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Unique Users</p>
                <p className="text-2xl font-bold text-purple-600 mt-1">{uniqueUsers}</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                <User className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by user, resource ID, or details..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F3A5F]/20 focus:border-[#1F3A5F] transition-all"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={filterAction}
                onChange={(e) => setFilterAction(e.target.value)}
                className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F3A5F]/20 focus:border-[#1F3A5F] transition-all bg-white"
              >
                <option value="all">All Actions</option>
                {uniqueActions.map(action => (
                  <option key={action} value={action}>{action}</option>
                ))}
              </select>
              <select
                value={filterResource}
                onChange={(e) => setFilterResource(e.target.value)}
                className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F3A5F]/20 focus:border-[#1F3A5F] transition-all bg-white"
              >
                <option value="all">All Resources</option>
                {uniqueResources.map(resource => (
                  <option key={resource} value={resource}>{resource}</option>
                ))}
              </select>
              <button className="px-4 py-2 bg-[#1F3A5F] text-white rounded-lg hover:bg-[#1F3A5F]/90 transition-colors flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logs Table */}
      <Card className="shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[180px]">Date & Time</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Resource</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-12">
                      <FileText className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                      <p className="text-gray-500">No audit logs found</p>
                      <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filters</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredLogs.map((log) => (
                    <TableRow key={log.id} className="hover:bg-gray-50 transition-colors">
                      <TableCell className="text-sm text-gray-700 whitespace-nowrap">
                        {formatDate(log.createdAt)}
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-gray-900 font-medium">{log.userEmail || 'System'}</div>
                        <div className="text-xs text-gray-500">{log.userRole}</div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={getActionVariant(log.action)}
                          className={getActionColorClass(log.action)}
                        >
                          {log.action}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          {getResourceIcon(log.resourceType)}
                          <span>{log.resourceType}</span>
                          <span className="text-xs text-gray-400 font-mono">{log.resourceId}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {log.success ? (
                          <span className="flex items-center gap-1 text-sm text-green-600">
                            <CheckCircle className="h-4 w-4" />
                            Success
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-sm text-red-600">
                            <XCircle className="h-4 w-4" />
                            Failed
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails(log)}
                          className="text-[#1F3A5F] hover:text-[#1F3A5F]/80 hover:bg-[#1F3A5F]/10"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Details Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Audit Log Details</DialogTitle>
            <DialogDescription>
              Full details of the audit log entry
            </DialogDescription>
          </DialogHeader>

          {selectedLog && (
            <div className="space-y-6 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">User</p>
                  <p className="font-medium text-gray-900">{selectedLog.userEmail || 'System'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Role</p>
                  <p className="font-medium text-gray-900">{selectedLog.userRole || 'SYSTEM'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Action</p>
                  <Badge 
                    variant={getActionVariant(selectedLog.action)}
                    className={getActionColorClass(selectedLog.action)}
                  >
                    {selectedLog.action}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Timestamp</p>
                  <p className="font-medium text-gray-900">{formatDate(selectedLog.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Resource Type</p>
                  <p className="font-medium text-gray-900">{selectedLog.resourceType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Resource ID</p>
                  <p className="font-medium text-gray-900 font-mono text-sm">{selectedLog.resourceId}</p>
                </div>
              </div>

              {selectedLog.details && (
                <div>
                  <p className="text-sm text-gray-500">Details</p>
                  <p className="mt-1 text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedLog.details}</p>
                </div>
              )}

              {selectedLog.oldValues && (
                <div>
                  <p className="text-sm text-gray-500">Old Values</p>
                  <pre className="mt-1 text-xs bg-gray-50 p-3 rounded-lg overflow-x-auto">
                    {JSON.stringify(selectedLog.oldValues, null, 2)}
                  </pre>
                </div>
              )}

              {selectedLog.newValues && (
                <div>
                  <p className="text-sm text-gray-500">New Values</p>
                  <pre className="mt-1 text-xs bg-gray-50 p-3 rounded-lg overflow-x-auto">
                    {JSON.stringify(selectedLog.newValues, null, 2)}
                  </pre>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className={`mt-1 flex items-center gap-2 ${selectedLog.success ? 'text-green-600' : 'text-red-600'}`}>
                    {selectedLog.success ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                    {selectedLog.success ? 'Success' : 'Failed'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">IP Address</p>
                  <p className="font-mono text-sm text-gray-900">{selectedLog.ipAddress || 'N/A'}</p>
                </div>
              </div>

              {selectedLog.errorMessage && (
                <div>
                  <p className="text-sm text-gray-500">Error Message</p>
                  <p className="mt-1 text-sm text-red-600 bg-red-50 p-3 rounded-lg">{selectedLog.errorMessage}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AuditLog;