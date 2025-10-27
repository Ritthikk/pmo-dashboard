import { Search, Download, Bell, User, Sun, Moon } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useTheme } from '../context/ThemeContext';
import { cn } from './ui/utils';

interface TopbarProps {
  userRole: 'admin' | 'manager';
  onExport?: () => void;
}

export function Topbar({ userRole, onExport }: TopbarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={cn(
      "h-16 border-b px-6 flex items-center justify-between",
      theme === 'light'
        ? "bg-white border-gray-200"
        : "bg-[#0d1117] border-gray-800"
    )}>
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input 
            placeholder="Search employees, skills, projects..."
            className={cn(
              "pl-10 placeholder:text-gray-500",
              theme === 'light'
                ? "bg-gray-50 border-gray-200 text-gray-900"
                : "bg-gray-900/50 border-gray-800 text-white"
            )}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <Button 
          onClick={toggleTheme}
          variant="outline"
          size="sm"
          className={cn(
            "gap-2",
            theme === 'light'
              ? "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              : "bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
          )}
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          {theme === 'light' ? 'Dark' : 'Light'}
        </Button>

        {userRole === 'admin' && onExport && (
          <Button 
            onClick={onExport}
            variant="outline" 
            className={cn(
              "gap-2",
              theme === 'light'
                ? "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                : "bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
            )}
          >
            <Download className="w-4 h-4" />
            Export
          </Button>
        )}
        
        <button className={cn(
          "relative p-2 transition-colors",
          theme === 'light'
            ? "text-gray-600 hover:text-gray-900"
            : "text-gray-400 hover:text-white"
        )}>
          <Bell className="w-5 h-5" />
          <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-[#86BC25] text-white text-xs border-0">
            3
          </Badge>
        </button>

        <button className={cn(
          "p-2 transition-colors",
          theme === 'light'
            ? "text-gray-600 hover:text-gray-900"
            : "text-gray-400 hover:text-white"
        )}>
          <User className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
