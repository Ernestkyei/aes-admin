// src/pages/applicant/applicant.tsx

import { useState } from 'react';

// Types
interface User {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

interface Application {
  id: string;
  type: string;
  status: 'Approved' | 'Rejected' | 'Pending' | 'Under Review';
  submittedDate: string;
  amount: number;
  progress: number;
}

const Applicant = () => {
  // State declarations with proper typing
  const [user] = useState<User | null>({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+233 20 123 4567'
  });
  
  const [loading] = useState<boolean>(false);
  
  const [applications] = useState<Application[]>([
    {
      id: 'APP-2026-001',
      type: 'Business Registration',
      status: 'Under Review',
      submittedDate: '2026-08-01',
      amount: 500,
      progress: 60
    },
    {
      id: 'APP-2026-002',
      type: 'Permit Renewal',
      status: 'Pending',
      submittedDate: '2026-08-05',
      amount: 250,
      progress: 30
    },
    {
      id: 'APP-2026-003',
      type: 'License Application',
      status: 'Approved',
      submittedDate: '2026-07-20',
      amount: 750,
      progress: 100
    }
  ]);

  // Stats data with proper typing
  const stats: Array<{
    title: string;
    value: string | number;
    color: 'blue' | 'green' | 'yellow' | 'purple';
    description: string;
  }> = [
    {
      title: "Total Applications",
      value: applications.length,
      color: "blue",
      description: "All time applications"
    },
    {
      title: "Under Review",
      value: applications.filter((app: Application) => app.status === 'Under Review').length,
      color: "yellow",
      description: "Awaiting review"
    },
    {
      title: "Approved",
      value: applications.filter((app: Application) => app.status === 'Approved').length,
      color: "green",
      description: "Successfully approved"
    },
    {
      title: "Total Spent",
      value: `₵${applications.reduce((sum: number, app: Application) => sum + app.amount, 0).toLocaleString()}`,
      color: "purple",
      description: "Fees paid"
    }
  ];

  // Status badge function with proper typing
  const getStatusBadge = (status: Application['status']): string => {
    const statusMap: Record<Application['status'], string> = {
      'Approved': 'text-green-600 border-green-200 bg-green-50',
      'Rejected': 'text-red-600 border-red-200 bg-red-50',
      'Pending': 'text-yellow-600 border-yellow-200 bg-yellow-50',
      'Under Review': 'text-blue-600 border-blue-200 bg-blue-50'
    };
    return statusMap[status] || statusMap['Pending'];
  };

  // Get progress bar color
  const getProgressColor = (status: Application['status']): string => {
    switch(status) {
      case 'Approved': return 'bg-green-500';
      case 'Rejected': return 'bg-red-500';
      case 'Under Review': return 'bg-blue-500';
      default: return 'bg-yellow-500';
    }
  };

  // Color classes for stats
  const colorClasses: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    green: "bg-green-50 text-green-600 border-green-100",
    yellow: "bg-yellow-50 text-yellow-600 border-yellow-100",
    purple: "bg-purple-50 text-purple-600 border-purple-100"
  };

  // Loading state UI
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.firstName || 'Applicant'}! 👋
          </h2>
          <p className="text-gray-600 mt-1">
            Track your applications, make payments, and manage your profile.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex flex-wrap gap-3">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors">
            <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Application
          </button>
          <button className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg flex items-center transition-colors">
            <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Profile
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, index) => {
          const colorClass = colorClasses[stat.color] || colorClasses.blue;
          
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 p-4 md:p-6 border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm text-gray-500 font-medium">{stat.title}</p>
                  <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{stat.description}</p>
                </div>
                <div className={`h-10 w-10 md:h-12 md:w-12 rounded-lg flex items-center justify-center border ${colorClass}`}>
                  <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs Section */}
      <div className="space-y-6">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px space-x-8">
            <button className="border-blue-500 text-blue-600 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm">
              Applications
            </button>
            <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm">
              Payments
            </button>
            <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm">
              Profile
            </button>
          </nav>
        </div>

        {/* Applications Tab Content */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">My Applications</h3>
                  <p className="text-sm text-gray-500">Track the status of all your applications</p>
                </div>
                <span className="text-sm border rounded-full px-3 py-1">
                  {applications.length} Total
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {applications.length === 0 ? (
                  <div className="text-center py-12">
                    <svg className="h-12 w-12 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-gray-900">No applications yet</h3>
                    <p className="text-gray-500 mt-2">Start your first application today</p>
                    <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                      Start Application
                    </button>
                  </div>
                ) : (
                  applications.map((app: Application) => {
                    const statusClass = getStatusBadge(app.status);
                    const progressColor = getProgressColor(app.status);
                    
                    return (
                      <div key={app.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-semibold text-gray-900">{app.type}</h4>
                              <span className="text-xs border rounded-full px-2 py-1 text-gray-500">
                                {app.id}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-4 mt-2">
                              <div className="flex items-center text-sm text-gray-500">
                                <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                {new Date(app.submittedDate).toLocaleDateString('en-GB', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric'
                                })}
                              </div>
                              <div className="flex items-center text-sm text-gray-500">
                                <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v1m0 1v1m0 1v1m0 1v1m0 1v1" />
                                </svg>
                                ₵{app.amount.toLocaleString()}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col items-start md:items-end gap-2">
                            <span className={`text-xs border rounded-full px-3 py-1 flex items-center ${statusClass}`}>
                              <span className="mr-1">●</span>
                              {app.status}
                            </span>
                            <div className="w-full md:w-32">
                              <div className="flex justify-between text-xs text-gray-500 mb-1">
                                <span>Progress</span>
                                <span>{app.progress}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full ${progressColor}`}
                                  style={{ width: `${app.progress}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button className="border border-gray-300 hover:bg-gray-50 px-3 py-1.5 rounded text-sm flex items-center transition-colors">
                            <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            View Details
                          </button>
                          {app.status === 'Pending' && (
                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm flex items-center transition-colors">
                              <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                              </svg>
                              Pay Now
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Payments Tab Content - Hidden by default */}
        <div className="hidden space-y-4">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Payment History</h3>
              <p className="text-sm text-gray-500">View all your transactions and invoices</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {applications.length === 0 ? (
                  <div className="text-center py-8">
                    <svg className="h-12 w-12 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <p className="text-gray-500">No payment history found</p>
                  </div>
                ) : (
                  applications.map((app: Application) => (
                    <div key={`payment-${app.id}`} className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-4 last:border-0 last:pb-0 gap-2">
                      <div>
                        <p className="font-medium text-gray-900">{app.type}</p>
                        <p className="text-sm text-gray-500">{app.id}</p>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <p className="font-bold text-gray-900">₵{app.amount.toLocaleString()}</p>
                        <span className={`text-xs border rounded-full px-3 py-1 ${
                          app.status === 'Approved' ? 'text-green-600 border-green-200' : 'text-yellow-600 border-yellow-200'
                        }`}>
                          {app.status === 'Approved' ? 'Paid' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Tab Content - Hidden by default */}
        <div className="hidden space-y-4">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Profile Information</h3>
                  <p className="text-sm text-gray-500">Manage your personal details</p>
                </div>
                <button className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm flex items-center w-full sm:w-auto transition-colors">
                  <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Profile
                </button>
              </div>
            </div>
            <div className="p-6">
              {user ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Full Name</label>
                    <p className="mt-1 text-gray-900 flex items-center">
                      <svg className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      {user.firstName} {user.lastName}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Email Address</label>
                    <p className="mt-1 text-gray-900 flex items-center">
                      <svg className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {user.email}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Phone Number</label>
                    <p className="mt-1 text-gray-900 flex items-center">
                      <svg className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {user.phone || 'Not provided'}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Member Since</label>
                    <p className="mt-1 text-gray-900 flex items-center">
                      <svg className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {new Date().toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start">
                  <svg className="h-5 w-5 text-yellow-600 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <p className="text-yellow-700">Please complete your profile to access all features.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 hover:bg-blue-100 border border-blue-200 cursor-pointer transition-colors shadow-sm hover:shadow-md rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <svg className="h-5 w-5 text-blue-600 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <div>
              <h4 className="font-semibold text-blue-700">New Application</h4>
              <p className="text-sm text-blue-600 mt-1">Start a new application</p>
            </div>
          </div>
        </div>
        <div className="bg-green-50 hover:bg-green-100 border border-green-200 cursor-pointer transition-colors shadow-sm hover:shadow-md rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <svg className="h-5 w-5 text-green-600 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            <div>
              <h4 className="font-semibold text-green-700">Make Payment</h4>
              <p className="text-sm text-green-600 mt-1">Pay application fees</p>
            </div>
          </div>
        </div>
        <div className="bg-purple-50 hover:bg-purple-100 border border-purple-200 cursor-pointer transition-colors shadow-sm hover:shadow-md rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <svg className="h-5 w-5 text-purple-600 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 className="font-semibold text-purple-700">Track Status</h4>
              <p className="text-sm text-purple-600 mt-1">Check application progress</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Applicant;