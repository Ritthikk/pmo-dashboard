import { Card } from './ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { cn } from './ui/utils';

interface KPICardProps {
  label: string;
  value: number;
  change?: string;
  iconName: string;
  trend?: 'up' | 'down';
}

export function KPICard({ label, value, change, iconName, trend }: KPICardProps) {
  const { theme } = useTheme();
  const Icon = (LucideIcons as any)[iconName] || LucideIcons.Activity;
  
  return (
    <Card className={cn(
      "p-6 transition-all",
      theme === 'light'
        ? "bg-white border-gray-200 hover:border-[#86BC25]/50 hover:shadow-lg"
        : "bg-gradient-to-br from-gray-900 to-gray-900/50 border-gray-800 hover:border-[#00A3A3]/30"
    )}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className={cn(
            "text-sm mb-2",
            theme === 'light' ? 'text-gray-600' : 'text-gray-400'
          )}>{label}</p>
          <p className={cn(
            "text-3xl mb-2",
            theme === 'light' ? 'text-gray-900' : 'text-white'
          )}>{value}</p>
          {change && (
            <div className="flex items-center gap-1">
              {trend === 'up' && <TrendingUp className="w-4 h-4 text-green-600" />}
              {trend === 'down' && <TrendingDown className="w-4 h-4 text-red-600" />}
              <span className={`text-sm ${trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : theme === 'light' ? 'text-gray-600' : 'text-gray-400'}`}>
                {change}
              </span>
            </div>
          )}
        </div>
        <div className={cn(
          "w-12 h-12 rounded-lg flex items-center justify-center",
          theme === 'light'
            ? "bg-[#86BC25]/10"
            : "bg-[#00A3A3]/10"
        )}>
          <Icon className={cn(
            "w-6 h-6",
            theme === 'light' ? 'text-[#86BC25]' : 'text-[#00A3A3]'
          )} />
        </div>
      </div>
    </Card>
  );
}
