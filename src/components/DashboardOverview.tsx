import { KPICard } from './KPICard';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { mockEmployees, mockRequirements } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';
import { cn } from './ui/utils';
import { Badge } from './ui/badge';
import { ChevronRight, AlertCircle, Download, Users } from 'lucide-react';

export function DashboardOverview() {
  const { theme } = useTheme();
  const activeEmployees = mockEmployees.filter(e => e.isActive);
  const benchCount = activeEmployees.filter(e => e.pod === 'Bench').length;
  
  // Calculate upcoming roll-offs (within 30 days)
  const today = new Date();
  const thirtyDaysFromNow = new Date(today);
  thirtyDaysFromNow.setDate(today.getDate() + 30);
  
  const upcomingRollOffEmployees = activeEmployees.filter(e => {
    if (!e.endDate) return false;
    const endDate = new Date(e.endDate);
    return endDate >= today && endDate <= thirtyDaysFromNow;
  }).map(e => {
    const endDate = new Date(e.endDate);
    const daysRemaining = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return { ...e, daysRemaining };
  }).sort((a, b) => a.daysRemaining - b.daysRemaining);

  const upcomingRollOffs = upcomingRollOffEmployees.length;

  const getDaysColor = (days: number) => {
    if (theme === 'light') {
      if (days <= 7) return 'text-red-600';
      if (days <= 14) return 'text-orange-600';
      if (days <= 21) return 'text-yellow-600';
      return 'text-green-600';
    } else {
      if (days <= 7) return 'text-red-400';
      if (days <= 14) return 'text-orange-400';
      if (days <= 21) return 'text-yellow-400';
      return 'text-green-400';
    }
  };

  const getAvatarColor = (index: number) => {
    const colors = [
      'bg-gradient-to-br from-pink-400 to-pink-500',
      'bg-gradient-to-br from-blue-400 to-blue-500',
      'bg-gradient-to-br from-yellow-400 to-yellow-500',
      'bg-gradient-to-br from-purple-400 to-purple-500',
      'bg-gradient-to-br from-green-400 to-green-500',
      'bg-gradient-to-br from-teal-400 to-teal-500',
    ];
    return colors[index % colors.length];
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getPriorityColor = (priority: string) => {
    if (theme === 'light') {
      return priority === 'high' 
        ? 'bg-red-100 text-red-700 border-red-200'
        : priority === 'medium'
          ? 'bg-orange-100 text-orange-700 border-orange-200'
          : 'bg-blue-100 text-blue-700 border-blue-200';
    } else {
      return priority === 'high' 
        ? 'bg-red-500/20 text-red-300 border-red-500/30'
        : priority === 'medium'
          ? 'bg-orange-500/20 text-orange-300 border-orange-500/30'
          : 'bg-blue-500/20 text-blue-300 border-blue-500/30';
    }
  };

  const getPodConfig = (pod: string) => {
    const configs: Record<string, { color: string; lightBg: string; darkBg: string; icon: string }> = {
      'Dell-Analytics': {
        color: theme === 'light' ? '#7C3AED' : '#A78BFA',
        lightBg: 'bg-purple-50 border-purple-200',
        darkBg: 'bg-purple-500/10 border-purple-500/30',
        icon: '📊'
      },
      'Dell-Cloud': {
        color: theme === 'light' ? '#0078D4' : '#60A5FA',
        lightBg: 'bg-blue-50 border-blue-200',
        darkBg: 'bg-blue-500/10 border-blue-500/30',
        icon: '☁️'
      },
      'Dell-Data': {
        color: theme === 'light' ? '#00A3A3' : '#2DD4BF',
        lightBg: 'bg-teal-50 border-teal-200',
        darkBg: 'bg-teal-500/10 border-teal-500/30',
        icon: '💾'
      },
      'Bench': {
        color: theme === 'light' ? '#F59E0B' : '#FBBF24',
        lightBg: 'bg-orange-50 border-orange-200',
        darkBg: 'bg-orange-500/10 border-orange-500/30',
        icon: '⏸️'
      }
    };
    return configs[pod] || configs['Bench'];
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className={cn(
          "text-2xl mb-1",
          theme === 'light' ? 'text-gray-900' : 'text-white'
        )}>Dashboard Overview</h1>
        <p className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>
          Real-time insights into resource allocation and utilization
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          label="Total Active Employees"
          value={activeEmployees.length}
          iconName="Users"
          change="+2 this month"
          trend="up"
        />
        <KPICard 
          label="Bench Count"
          value={benchCount}
          iconName="UserX"
          change="-1 from last week"
          trend="down"
        />
        <KPICard 
          label="Upcoming Roll-Offs"
          value={upcomingRollOffs}
          iconName="CalendarClock"
          change="Next 30 days"
        />
        <KPICard 
          label="Active Projects"
          value={4}
          iconName="FolderKanban"
          change="Across 3 portfolios"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Roll-offs */}
        <Card className={cn(
          "p-6",
          theme === 'light'
            ? "bg-white border-gray-200"
            : "bg-gradient-to-br from-gray-900 to-gray-900/50 border-gray-800"
        )}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={cn(
              "text-lg",
              theme === 'light' ? 'text-gray-900' : 'text-white'
            )}>Upcoming Roll-offs</h3>
            <button className={cn(
              "text-sm flex items-center gap-1 hover:underline",
              theme === 'light' ? 'text-[#00A3A3]' : 'text-[#00A3A3]'
            )}>
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-4">
            {upcomingRollOffEmployees.slice(0, 6).map((employee, index) => (
              <div key={employee.id} className="flex items-start gap-4">
                {/* Avatar */}
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0",
                  getAvatarColor(index)
                )}>
                  <span className="text-sm">{getInitials(employee.name)}</span>
                </div>
                
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className={cn(
                    theme === 'light' ? 'text-gray-900' : 'text-white'
                  )}>
                    {employee.name}
                  </div>
                  <div className={cn(
                    "text-sm mb-2",
                    theme === 'light' ? 'text-gray-600' : 'text-gray-400'
                  )}>
                    {employee.role} • Roll-off: {employee.endDate}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {employee.skillSet.slice(0, 3).map((skill: string) => (
                      <Badge 
                        key={skill} 
                        variant="outline" 
                        className={cn(
                          "text-xs",
                          theme === 'light'
                            ? 'bg-gray-50 text-gray-700 border-gray-300'
                            : 'bg-gray-800/50 text-gray-300 border-gray-700'
                        )}
                      >
                        {skill}
                      </Badge>
                    ))}
                    {employee.skillSet.length > 3 && (
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "text-xs",
                          theme === 'light'
                            ? 'bg-gray-50 text-gray-700 border-gray-300'
                            : 'bg-gray-800/50 text-gray-300 border-gray-700'
                        )}
                      >
                        +{employee.skillSet.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
                
                {/* Days */}
                <div className="text-right flex-shrink-0">
                  <div className={cn(
                    "text-lg",
                    getDaysColor(employee.daysRemaining)
                  )}>
                    {employee.daysRemaining}
                  </div>
                  <div className={cn(
                    "text-xs",
                    theme === 'light' ? 'text-gray-600' : 'text-gray-400'
                  )}>
                    days
                  </div>
                </div>
              </div>
            ))}
            
            {upcomingRollOffEmployees.length === 0 && (
              <div className={cn(
                "text-center py-8",
                theme === 'light' ? 'text-gray-500' : 'text-gray-400'
              )}>
                No upcoming roll-offs in the next 30 days
              </div>
            )}
          </div>
        </Card>

        {/* Client Requirements */}
        <Card className={cn(
          "p-6",
          theme === 'light'
            ? "bg-white border-gray-200"
            : "bg-gradient-to-br from-gray-900 to-gray-900/50 border-gray-800"
        )}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={cn(
              "text-lg",
              theme === 'light' ? 'text-gray-900' : 'text-white'
            )}>Client Requirements</h3>
            <div className="flex items-center gap-2">
              <Badge className={cn(
                theme === 'light'
                  ? 'bg-blue-100 text-blue-700 border-blue-200'
                  : 'bg-blue-500/20 text-blue-300 border-blue-500/30'
              )}>
                {mockRequirements.reduce((sum, req) => sum + req.count, 0)} Total
              </Badge>
              <Button
                onClick={() => {
                  alert('Exporting requirements to Excel...');
                }}
                size="sm"
                variant="outline"
                className={cn(
                  "gap-2",
                  theme === 'light'
                    ? "border-gray-300 hover:bg-gray-50 text-gray-700"
                    : "border-gray-600 hover:bg-gray-800 text-gray-300"
                )}
              >
                <Download className="w-3 h-3" />
                Export
              </Button>
            </div>
          </div>
          
          <div className="space-y-3">
            {mockRequirements.map((req) => (
              <div 
                key={req.id} 
                className={cn(
                  "p-4 rounded-lg border flex items-center justify-between",
                  theme === 'light'
                    ? 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    : 'bg-gray-800/30 border-gray-700 hover:bg-gray-800/50',
                  "transition-colors"
                )}
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                    theme === 'light' ? 'bg-white border-2 border-gray-300' : 'bg-gray-900 border-2 border-gray-600'
                  )}>
                    <span className={cn(
                      theme === 'light' ? 'text-gray-900' : 'text-white'
                    )}>
                      {req.count}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className={cn(
                      "flex items-center gap-2 mb-1",
                      theme === 'light' ? 'text-gray-900' : 'text-white'
                    )}>
                      <span>{req.skillSet}</span>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "text-xs",
                          theme === 'light'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-blue-500/10 text-blue-300 border-blue-500/30'
                        )}
                      >
                        {req.experienceLevel}
                      </Badge>
                    </div>
                    <div className={cn(
                      "text-sm",
                      theme === 'light' ? 'text-gray-600' : 'text-gray-400'
                    )}>
                      {req.pod}
                    </div>
                  </div>
                </div>
                
                <Badge className={getPriorityColor(req.priority)}>
                  {req.priority}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Pod Allocation Summary */}
      <Card className={cn(
        "p-6",
        theme === 'light'
          ? "bg-white border-gray-200"
          : "bg-gradient-to-br from-gray-900 to-gray-900/50 border-gray-800"
      )}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className={cn(
              "text-lg mb-1",
              theme === 'light' ? 'text-gray-900' : 'text-white'
            )}>Pod Allocation Summary</h3>
            <p className={cn(
              "text-sm",
              theme === 'light' ? 'text-gray-600' : 'text-gray-400'
            )}>Active employees per project pod</p>
          </div>
          <div className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg",
            theme === 'light' ? 'bg-gray-50' : 'bg-gray-800/50'
          )}>
            <Users className={cn(
              "w-4 h-4",
              theme === 'light' ? 'text-gray-600' : 'text-gray-400'
            )} />
            <span className={cn(
              theme === 'light' ? 'text-gray-900' : 'text-white'
            )}>
              {activeEmployees.length} Total
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {['Dell-Analytics', 'Dell-Cloud', 'Dell-Data', 'Bench'].map((pod) => {
            const count = activeEmployees.filter(e => e.pod === pod).length;
            const config = getPodConfig(pod);
            const percentage = activeEmployees.length > 0 
              ? Math.round((count / activeEmployees.length) * 100) 
              : 0;
            
            return (
              <div 
                key={pod} 
                className={cn(
                  "p-5 rounded-xl border-2 transition-all hover:shadow-lg",
                  theme === 'light' ? config.lightBg : config.darkBg
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{config.icon}</div>
                  <Badge 
                    variant="outline"
                    className={cn(
                      "text-xs",
                      theme === 'light'
                        ? 'bg-white/80 border-gray-300'
                        : 'bg-gray-900/50 border-gray-600'
                    )}
                  >
                    {percentage}%
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span 
                      className="text-3xl"
                      style={{ color: config.color }}
                    >
                      {count}
                    </span>
                    <span className={cn(
                      "text-sm",
                      theme === 'light' ? 'text-gray-600' : 'text-gray-400'
                    )}>
                      {count === 1 ? 'member' : 'members'}
                    </span>
                  </div>
                  
                  <div className={cn(
                    theme === 'light' ? 'text-gray-900' : 'text-white'
                  )}>
                    {pod}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
