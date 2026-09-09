// src/components/layout/AppSidebar.tsx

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
  CreditCard,
  Settings,
  LogOut,
  GraduationCap,
  BarChart3,
  Bell,
  HelpCircle,
  FileText,        // NEW: For Audit Log
  type LucideIcon,
} from "lucide-react";
import authService from '@/services/authService';

// ============================================================================
// Types & Interfaces
// ============================================================================

interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

// ============================================================================
// Constants
// ============================================================================

const APP_NAME = 'Admission Registry';
const APP_SUBTITLE = 'Admin Panel';

const NAV_ITEMS: readonly NavItem[] = [
  { title: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { title: 'Applicants', href: '/admin/applicants', icon: Users },
  { title: 'Payments', href: '/admin/payments', icon: CreditCard },  // NEW
  { title: 'Reports', href: '/admin/reports', icon: BarChart3 },
  { title: 'Notifications', href: '/admin/notifications', icon: Bell },
  { title: 'Audit Log', href: '/admin/audit-log', icon: FileText }, 
  { title: 'Settings', href: '/admin/settings', icon: Settings },
  { title: 'Help', href: '/admin/help', icon: HelpCircle },
  
] as const;

// ============================================================================
// Styles
// ============================================================================

const STYLES = {
  // Brand colors
  brand: {
    primary: '#1F3A5F',
    primaryLight: '#1F3A5F/10',
  },
  // Menu item states - hover feedback added, no underline
  menu: {
    base: 'px-4 py-3 rounded-lg mx-2 transition-colors duration-200 group',
    active: 'bg-[#1F3A5F]/10 text-[#1F3A5F] font-semibold',
    inactive: 'hover:bg-[#1F3A5F]/5',
    link: 'flex items-center gap-3.5 w-full no-underline',
  },
  // Icon states
  icon: {
    active: 'text-[#1F3A5F]',
    inactive: 'text-gray-500 group-hover:text-[#1F3A5F]',
  },
  // Text states - hover color change, still no underline
  text: {
    active: 'text-[#1F3A5F] font-semibold',
    inactive: 'text-gray-700 group-hover:text-[#1F3A5F]',
  },
  // Logout button
  logout: {
    base: 'w-full hover:bg-red-50 transition-all duration-200 group px-4 py-3 rounded-lg mx-2 hover:scale-[1.02]',
    content: 'flex items-center gap-3.5 w-full text-red-600 hover:text-red-700 no-underline',
    icon: 'h-5 w-5 transition-transform group-hover:scale-110',
  },
} as const;

// ============================================================================
// Component
// ============================================================================

export function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  // --------------------------------------------------------------------------
  // Handlers
  // --------------------------------------------------------------------------

  const handleLogout = async (): Promise<void> => {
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

  // --------------------------------------------------------------------------
  // Helper Functions
  // --------------------------------------------------------------------------

  const isActivePath = (href: string): boolean => {
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  const getMenuItemClasses = (isActive: boolean): string => {
    const base = STYLES.menu.base;
    const state = isActive ? STYLES.menu.active : STYLES.menu.inactive;
    return `${base} ${state}`;
  };

  const getIconClasses = (isActive: boolean): string => {
    return `h-5 w-5 transition-colors ${isActive ? STYLES.icon.active : STYLES.icon.inactive}`;
  };

  const getTextClasses = (isActive: boolean): string => {
    return `text-base transition-colors ${isActive ? STYLES.text.active : STYLES.text.inactive}`;
  };

  // --------------------------------------------------------------------------
  // Render
  // --------------------------------------------------------------------------

  return (
    <Sidebar>
      {/* Header */}
      <SidebarHeader className="border-b px-4 py-4">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1F3A5F] text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          
          {/* App Info */}
          <div>
            <h2 className="text-base font-semibold text-gray-900">{APP_NAME}</h2>
            <p className="text-xs text-gray-500">{APP_SUBTITLE}</p>
          </div>
        </div>
      </SidebarHeader>

      {/* Navigation Menu */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = isActivePath(item.href);
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={isActive}
                      className={getMenuItemClasses(isActive)}
                    >
                      <Link to={item.href} className={STYLES.menu.link}>
                        <Icon className={getIconClasses(isActive)} />
                        <span className={getTextClasses(isActive)}>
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
              className={STYLES.logout.base}
            >
              <div className={STYLES.logout.content}>
                <LogOut className={STYLES.logout.icon} />
                <span className="font-medium text-base">Logout</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

// ============================================================================
// Default Export
// ============================================================================

export default AppSidebar;