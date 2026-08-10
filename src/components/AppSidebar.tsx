import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  FileText,
  CreditCard,
  Settings,
  LogOut,
  GraduationCap,
  BarChart3,
  Bell,
  HelpCircle,
} from "lucide-react";
import authService from '@/services/authService';

// All navigation items at the same level
const navItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Applicants",
    href: "/admin/applicants",
    icon: Users,
  },
  {
    title: "Applications",
    href: "/admin/applications",
    icon: FileText,
  },
  {
    title: "Payments",
    href: "/admin/payments",
    icon: CreditCard,
  },
  {
    title: "Reports",
    href: "/admin/reports",
    icon: BarChart3,
  },
  {
    title: "Notifications",
    href: "/admin/notifications",
    icon: Bell,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
  {
    title: "Help",
    href: "/admin/help",
    icon: HelpCircle,
  },
];

export function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.logout();
      toast.success('Logged out successfully! 👋');
      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } catch (error) {
      toast.error('Logout failed. Please try again.');
    }
  };

  return (
    <Sidebar>
      {/* Header */}
      <SidebarHeader className="border-b px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1F3A5F] text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-900">Admission Registry</h2>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </div>
      </SidebarHeader>

      {/* Content - All items flat, no groups */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href || 
                  location.pathname.startsWith(item.href + '/');
                
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton 
                      isActive={isActive}
                      className={`hover:bg-gray-100 transition-all duration-200 px-4 py-3 rounded-lg mx-2 ${
                        isActive 
                          ? 'bg-[#1F3A5F]/10 text-[#1F3A5F] font-semibold' 
                          : 'hover:scale-[1.02]'
                      }`}
                    >
                      <Link 
                        to={item.href} 
                        className="flex items-center gap-3.5 w-full"
                      >
                        <item.icon 
                          className={`h-5 w-5 transition-colors ${
                            isActive ? 'text-[#1F3A5F]' : 'text-gray-500 group-hover:text-[#1F3A5F]'
                          }`} 
                        />
                        <span className={`text-base transition-colors ${
                          isActive ? 'text-[#1F3A5F] font-semibold' : 'text-gray-700 group-hover:text-[#1F3A5F]'
                        }`}>
                          {item.title}
                        </span>
                        {isActive && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#1F3A5F]" />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer - Logout */}
      <SidebarFooter className="border-t p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={handleLogout}
              className="w-full hover:bg-red-50 transition-all duration-200 group px-4 py-3 rounded-lg mx-2 hover:scale-[1.02]"
            >
              <div className="flex items-center gap-3.5 w-full text-red-600 hover:text-red-700">
                <LogOut className="h-5 w-5 transition-transform group-hover:scale-110" />
                <span className="font-medium text-base">Logout</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}