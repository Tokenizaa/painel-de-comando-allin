import * as React from 'react';
import { 
  LayoutDashboard, 
  Upload, 
  Users, 
  UserCircle, 
  MessageSquare, 
  FileText, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Target,
  Menu
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Button } from '../ui/button';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  collapsed?: boolean;
  onClick?: () => void;
  key?: React.Key;
}

const SidebarItem = ({ icon: Icon, label, active, collapsed, onClick }: SidebarItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center w-full px-3 py-2 text-sm font-medium transition-all rounded-md group",
      active 
        ? "bg-slate-800 text-indigo-400 shadow-sm" 
        : "text-slate-400 hover:bg-slate-800 hover:text-white",
      collapsed && "justify-center px-0"
    )}
  >
    <Icon className={cn("w-4 h-4", active ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300")} />
    {!collapsed && <span className="ml-3 truncate">{label}</span>}
  </button>
);

export type NavItem = 'dashboard' | 'imports' | 'leads' | 'customer360' | 'campaigns' | 'templates' | 'segmentation' | 'analytics' | 'settings';

interface SidebarProps {
  activeItem: NavItem;
  onChangeItem: (item: NavItem) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar = ({ activeItem, onChangeItem, mobileOpen, setMobileOpen }: SidebarProps) => {
  const [collapsed, setCollapsed] = React.useState(false);

  const navItems: { id: NavItem; label: string; icon: any }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'imports', label: 'Importações', icon: Upload },
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'customer360', label: 'Customer 360', icon: UserCircle },
    { id: 'campaigns', label: 'Campanhas', icon: MessageSquare },
    { id: 'templates', label: 'Templates', icon: FileText },
    { id: 'segmentation', label: 'Segmentação', icon: Target },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[60] lg:hidden" 
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-[70] flex flex-col border-r border-slate-800 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 lg:static lg:translate-x-0 h-screen",
          collapsed ? "w-16" : "w-60",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/20">
              <span className="text-white text-xs">DO</span>
            </div>
            {(!collapsed || mobileOpen) && <span className="text-white">Orchestra</span>}
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setCollapsed(!collapsed)}
            className={cn("h-8 w-8 hidden lg:flex", collapsed && "mx-auto")}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setMobileOpen(false)}
            className="h-8 w-8 lg:hidden"
          >
            <ChevronLeft size={16} />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
          {navItems.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activeItem === item.id}
              collapsed={collapsed && !mobileOpen}
              onClick={() => {
                onChangeItem(item.id);
                setMobileOpen(false);
              }}
            />
          ))}
        </div>

        <div className="p-3 border-t border-slate-800">
          <SidebarItem
            icon={Settings}
            label="Configurações"
            active={activeItem === 'settings'}
            collapsed={collapsed && !mobileOpen}
            onClick={() => {
              onChangeItem('settings');
              setMobileOpen(false);
            }}
          />
          <SidebarItem
            icon={LogOut}
            label="Sair"
            collapsed={collapsed && !mobileOpen}
          />
          
          {/* User Profile Info from Design */}
          {!collapsed && (
            <div className="mt-4 pt-4 border-t border-slate-800/50 px-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden ring-1 ring-slate-800">
                   <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 opacity-50" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[11px] font-semibold text-white truncate">Admin Orchestra</p>
                  <p className="text-[9px] text-slate-500 truncate">orchestra.v2.prod</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
