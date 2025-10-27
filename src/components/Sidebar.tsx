import { LayoutDashboard, Users, Bot, History, LogOut } from 'lucide-react';
import { cn } from './ui/utils';
import { useTheme } from '../context/ThemeContext';

interface SidebarProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
  userRole: 'admin' | 'manager';
}

export function Sidebar({ currentScreen, onNavigate, userRole }: SidebarProps) {
  const { theme } = useTheme();
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'manager'] },
    { id: 'resources', label: 'Resources', icon: Users, roles: ['admin', 'manager'] },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Bot, roles: ['admin', 'manager'] },
    { id: 'edit-history', label: 'Edit History', icon: History, roles: ['admin'] },
  ];

  return (
    <div className={cn(
      "w-64 h-screen border-r flex flex-col",
      theme === 'light' 
        ? "bg-white border-gray-200" 
        : "bg-[#0d1117] border-gray-800"
    )}>
      {/* Logo */}
      <div className={cn(
        "p-6 border-b",
        theme === 'light' ? "border-gray-200" : "border-gray-800"
      )}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#86BC25] to-[#00A3A3] rounded-lg flex items-center justify-center">
            <span className="text-white">D</span>
          </div>
          <div>
            <div className={theme === 'light' ? 'text-gray-900' : 'text-white'}>PMO Dashboard</div>
            <div className="text-xs text-gray-500">Deloitte × Dell</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navItems
            .filter(item => item.roles.includes(userRole))
            .map(item => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
                    theme === 'light' 
                      ? isActive 
                        ? "bg-[#86BC25]/10 text-[#86BC25] border border-[#86BC25]/30" 
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                      : isActive 
                        ? "bg-[#00A3A3]/20 text-[#00A3A3] border border-[#00A3A3]/30" 
                        : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
        </div>
      </nav>

      {/* User Info */}
      <div className={cn(
        "p-4 border-t",
        theme === 'light' ? "border-gray-200" : "border-gray-800"
      )}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#86BC25] to-[#00A3A3] rounded-full flex items-center justify-center">
            <span className="text-white text-sm">{userRole === 'admin' ? 'PA' : 'PM'}</span>
          </div>
          <div className="flex-1">
            <div className={cn(
              "text-sm",
              theme === 'light' ? 'text-gray-900' : 'text-white'
            )}>
              {userRole === 'admin' ? 'PMO Admin' : 'Project Manager'}
            </div>
            <div className="text-xs text-gray-500">
              {userRole === 'admin' ? 'Full Access' : 'Read Only'}
            </div>
          </div>
        </div>
        <button className={cn(
          "w-full flex items-center gap-2 px-4 py-2 rounded-lg transition-all",
          theme === 'light'
            ? "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            : "text-gray-400 hover:text-white hover:bg-gray-800/50"
        )}>
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Sign Out</span>
        </button>
      </div>
    </div>
  );
}
