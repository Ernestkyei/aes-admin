import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, FileText, CreditCard, BarChart3, ArrowUp, ArrowDown } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BarChart, PieChart } from '@/components/charts';
import authService from '../../services/authService.js';
import type { User } from '../../types/auth.js';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Chart data
  const monthlyData = [
    { month: 'Jan', revenue: 12000 },
    { month: 'Feb', revenue: 15000 },
    { month: 'Mar', revenue: 18000 },
    { month: 'Apr', revenue: 22000 },
    { month: 'May', revenue: 26000 },
    { month: 'Jun', revenue: 32000 },
  ];

  const applicationStatusData = [
    { name: 'Approved', value: 45 },
    { name: 'Pending', value: 30 },
    { name: 'Rejected', value: 15 },
    { name: 'Under Review', value: 25 },
  ];

  // Stats data
  const stats = [
    {
      title: "Total Users",
      value: "1,234",
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "blue"
    },
    {
      title: "Applications",
      value: "56",
      change: "+8%",
      trend: "up",
      icon: FileText,
      color: "green"
    },
    {
      title: "Pending Payments",
      value: "12",
      change: "-3%",
      trend: "down",
      icon: CreditCard,
      color: "yellow"
    },
    {
      title: "Revenue",
      value: "₵24,500",
      change: "+15%",
      trend: "up",
      icon: BarChart3,
      color: "purple"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      user: "John Doe",
      action: "registered as a new user",
      time: "2 minutes ago",
      status: "New",
      statusColor: "blue"
    },
    {
      id: 2,
      user: "Jane Smith",
      action: "payment verified",
      time: "15 minutes ago",
      status: "Verified",
      statusColor: "green"
    },
    {
      id: 3,
      user: "Mike Johnson",
      action: "submitted an application",
      time: "1 hour ago",
      status: "Pending",
      statusColor: "yellow"
    },
    {
      id: 4,
      user: "Sarah Williams",
      action: "updated profile information",
      time: "3 hours ago",
      status: "Updated",
      statusColor: "purple"
    }
  ];

  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    yellow: "bg-yellow-50 text-yellow-600",
    purple: "bg-purple-50 text-purple-600"
  };

  const statusColors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    yellow: "bg-yellow-50 text-yellow-600",
    purple: "bg-purple-50 text-purple-600"
  };

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.firstName || 'Admin'}! 👋
        </h2>
        <p className="text-gray-600 mt-1">
          Here's what's happening with your applications today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const isUp = stat.trend === 'up';
          const trendColor = isUp ? "text-green-600" : "text-red-600";
          
          return (
            <Card key={index} className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trendColor}`}>
                      {isUp ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                      {stat.change}
                    </div>
                  </div>
                  <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Bar Chart - Revenue */}
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue from subscriptions</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              data={monthlyData}
              dataKey="revenue"
              xAxisKey="month"
              colors={['#1F3A5F']}
              height={300}
            />
          </CardContent>
        </Card>

        {/* Pie Chart - Application Status */}
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Application Status</CardTitle>
            <CardDescription>Distribution of applications</CardDescription>
          </CardHeader>
          <CardContent>
            <PieChart
              data={applicationStatusData}
              dataKey="value"
              nameKey="name"
              colors={['#1F3A5F', '#B8863B', '#5C6B7A', '#3B82F6']} 
              height={300}
            />
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="shadow-sm hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest actions from your users</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-100">
            {recentActivities.map((activity) => {
              return (
                <div key={activity.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-semibold">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${statusColors[activity.statusColor as keyof typeof statusColors]}`}>
                    {activity.status}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50 hover:bg-blue-100 border-none cursor-pointer transition-colors shadow-sm hover:shadow-md">
          <CardContent className="p-4">
            <p className="font-semibold text-blue-700">View All Applications</p>
            <p className="text-sm text-blue-600 mt-1">Review pending applications</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50 hover:bg-green-100 border-none cursor-pointer transition-colors shadow-sm hover:shadow-md">
          <CardContent className="p-4">
            <p className="font-semibold text-green-700">Manage Users</p>
            <p className="text-sm text-green-600 mt-1">Add or remove users</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 hover:bg-purple-100 border-none cursor-pointer transition-colors shadow-sm hover:shadow-md">
          <CardContent className="p-4">
            <p className="font-semibold text-purple-700">Generate Reports</p>
            <p className="text-sm text-purple-600 mt-1">Export data and analytics</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;