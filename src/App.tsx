import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import Login from "@/pages/auth/Login";
import AdminLayout from "@/pages/admin/AdminLayout";
import Dashboard from "@/pages/admin/Dashboard";
import Applicant from "@/pages/admin/applicants";
import ApplicationDetail from "@/pages/admin/applicants/ApplicationDetail";
import Payments from "@/pages/admin/Payments";
import Reports from "@/pages/admin/Reports";
import Settings from "@/pages/admin/Settings";
import Notifications from "@/pages/admin/Notifications";
import Help from "@/pages/admin/Help";
import AuditLog from "./pages/admin/AuditLog/AuditLog";

function App() {
  return (
    <TooltipProvider>
      <BrowserRouter>
        <Toaster 
          position="top-center"
          toastOptions={{
            duration: 3000,
          }}
        />
        
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />          
          
          {/* Admin routes with sidebar layout */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="applicants" element={<Applicant />} />
            <Route path="applicants/:id" element={<ApplicationDetail />} />
            <Route path="payments" element={<Payments />} />
            <Route path="audit-log" element={<AuditLog />} /> 
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="help" element={<Help />} />
          </Route>
          
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  );
}

export default App;