import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { DashboardOverview } from './components/DashboardOverview';
import { ResourceManagement } from './components/ResourceManagement';
import { AIChatAssistant } from './components/AIChatAssistant';
import { EditHistory } from './components/EditHistory';
import { Button } from './components/ui/button';
import { UserCog } from 'lucide-react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { cn } from './components/ui/utils';

type Screen = 'dashboard' | 'resources' | 'ai-assistant' | 'edit-history';
type UserRole = 'admin' | 'manager';

function AppContent() {
  const { theme } = useTheme();
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [userRole, setUserRole] = useState<UserRole>('admin');

  const handleExport = () => {
    alert('Exporting data to Excel...');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'resources':
        return <ResourceManagement userRole={userRole} />;
      case 'ai-assistant':
        return <AIChatAssistant />;
      case 'edit-history':
        return <EditHistory />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className={cn(
      "flex h-screen",
      theme === 'light' ? 'bg-gray-50' : 'bg-[#0d1117]'
    )}>
      {/* Sidebar */}
      <Sidebar 
        currentScreen={currentScreen} 
        onNavigate={setCurrentScreen} 
        userRole={userRole}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <Topbar userRole={userRole} onExport={handleExport} />

        {/* Demo Role Switcher (for demonstration purposes) */}
        <div className={cn(
          "px-6 py-3 border-b flex items-center justify-between",
          theme === 'light'
            ? 'bg-blue-50 border-blue-100'
            : 'bg-gray-900/50 border-gray-800'
        )}>
          <div className={cn(
            "flex items-center gap-2 text-sm",
            theme === 'light' ? 'text-gray-700' : 'text-gray-400'
          )}>
            <UserCog className="w-4 h-4" />
            <span>Demo Mode: Switch roles to see different access levels</span>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => setUserRole('admin')}
              variant={userRole === 'admin' ? 'default' : 'outline'}
              size="sm"
              className={userRole === 'admin' 
                ? theme === 'light'
                  ? 'bg-[#86BC25] hover:bg-[#76a820] text-white'
                  : 'bg-[#00A3A3] hover:bg-[#008a8a] text-white'
                : theme === 'light'
                  ? 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  : 'bg-transparent border-gray-700 text-gray-400 hover:bg-gray-800'
              }
            >
              PMO Admin
            </Button>
            <Button
              onClick={() => setUserRole('manager')}
              variant={userRole === 'manager' ? 'default' : 'outline'}
              size="sm"
              className={userRole === 'manager' 
                ? theme === 'light'
                  ? 'bg-[#86BC25] hover:bg-[#76a820] text-white'
                  : 'bg-[#00A3A3] hover:bg-[#008a8a] text-white'
                : theme === 'light'
                  ? 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  : 'bg-transparent border-gray-700 text-gray-400 hover:bg-gray-800'
              }
            >
              Manager (Read-Only)
            </Button>
          </div>
        </div>

        {/* Screen Content */}
        <div className="flex-1 overflow-auto">
          {renderScreen()}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
