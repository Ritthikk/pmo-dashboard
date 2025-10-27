import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Search, RotateCcw, Calendar } from 'lucide-react';
import { mockEditLogs } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';
import { cn } from './ui/utils';

export function EditHistory() {
  const { theme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const filteredLogs = mockEditLogs.filter(log => {
    const matchesSearch = 
      log.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.field.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.editedBy.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDate = !selectedDate || log.timestamp.startsWith(selectedDate);
    
    return matchesSearch && matchesDate;
  });

  const handleRevert = (logId: string) => {
    const log = mockEditLogs.find(l => l.id === logId);
    if (log) {
      if (confirm(`Are you sure you want to revert ${log.field} back to "${log.previousValue}"?`)) {
        alert('Change reverted successfully!');
      }
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className={cn(
          "text-2xl mb-1",
          theme === 'light' ? 'text-gray-900' : 'text-white'
        )}>Edit History</h1>
        <p className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>
          Track all resource changes and revert when needed
        </p>
      </div>

      {/* Filters */}
      <Card className={cn(
        "p-4",
        theme === 'light'
          ? "bg-white border-gray-200"
          : "bg-gradient-to-br from-gray-900 to-gray-900/50 border-gray-800"
      )}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by employee, field, or editor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={cn(
                "pl-10 placeholder:text-gray-500",
                theme === 'light'
                  ? "bg-gray-50 border-gray-200 text-gray-900"
                  : "bg-gray-800/50 border-gray-700 text-white"
              )}
            />
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className={cn(
                "pl-10",
                theme === 'light'
                  ? "bg-gray-50 border-gray-200 text-gray-900"
                  : "bg-gray-800/50 border-gray-700 text-white"
              )}
            />
          </div>
        </div>
      </Card>

      {/* Results Count */}
      <div className={cn(
        "text-sm",
        theme === 'light' ? 'text-gray-600' : 'text-gray-400'
      )}>
        Showing {filteredLogs.length} of {mockEditLogs.length} edit records
      </div>

      {/* Table */}
      <Card className={cn(
        theme === 'light'
          ? "bg-white border-gray-200"
          : "bg-gradient-to-br from-gray-900 to-gray-900/50 border-gray-800"
      )}>
        <ScrollArea className="h-[600px]">
          <Table>
            <TableHeader className={cn(
              "sticky top-0 z-10",
              theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'
            )}>
              <TableRow className={cn(
                "hover:bg-transparent",
                theme === 'light' ? 'border-gray-200' : 'border-gray-800'
              )}>
                <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Employee</TableHead>
                <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Field Changed</TableHead>
                <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Previous Value</TableHead>
                <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>New Value</TableHead>
                <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Edited By</TableHead>
                <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Date/Time</TableHead>
                <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow 
                  key={log.id} 
                  className={cn(
                    theme === 'light'
                      ? 'border-gray-200 hover:bg-gray-50'
                      : 'border-gray-800 hover:bg-gray-800/30'
                  )}
                >
                  <TableCell className={theme === 'light' ? 'text-gray-900' : 'text-white'}>{log.employeeName}</TableCell>
                  <TableCell>
                    <Badge className={cn(
                      theme === 'light'
                        ? 'bg-blue-100 text-blue-700 border-blue-200'
                        : 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                    )}>
                      {log.field}
                    </Badge>
                  </TableCell>
                  <TableCell className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>
                    <code className={cn(
                      "px-2 py-1 rounded text-sm",
                      theme === 'light'
                        ? 'bg-red-50 text-red-700'
                        : 'bg-red-500/10 text-red-300'
                    )}>
                      {log.previousValue}
                    </code>
                  </TableCell>
                  <TableCell className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>
                    <code className={cn(
                      "px-2 py-1 rounded text-sm",
                      theme === 'light'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-green-500/10 text-green-300'
                    )}>
                      {log.newValue}
                    </code>
                  </TableCell>
                  <TableCell className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>{log.editedBy}</TableCell>
                  <TableCell className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>
                    {formatTimestamp(log.timestamp)}
                  </TableCell>
                  <TableCell>
                    <Button
                      onClick={() => handleRevert(log.id)}
                      variant="ghost"
                      size="sm"
                      className={cn(
                        "gap-2",
                        theme === 'light'
                          ? 'text-orange-600 hover:text-orange-700 hover:bg-orange-50'
                          : 'text-orange-400 hover:text-orange-300 hover:bg-orange-500/10'
                      )}
                    >
                      <RotateCcw className="w-4 h-4" />
                      Revert
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </Card>

      {/* Legend */}
      <Card className={cn(
        "p-4",
        theme === 'light'
          ? "bg-white border-gray-200"
          : "bg-gradient-to-br from-gray-900 to-gray-900/50 border-gray-800"
      )}>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-3 h-3 rounded border",
              theme === 'light'
                ? 'bg-red-50 border-red-200'
                : 'bg-red-500/20 border-red-500/30'
            )}></div>
            <span className={theme === 'light' ? 'text-gray-700' : 'text-gray-400'}>Previous Value</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-3 h-3 rounded border",
              theme === 'light'
                ? 'bg-green-50 border-green-200'
                : 'bg-green-500/20 border-green-500/30'
            )}></div>
            <span className={theme === 'light' ? 'text-gray-700' : 'text-gray-400'}>New Value</span>
          </div>
          <div className="flex items-center gap-2">
            <RotateCcw className={cn(
              "w-4 h-4",
              theme === 'light' ? 'text-orange-600' : 'text-orange-400'
            )} />
            <span className={theme === 'light' ? 'text-gray-700' : 'text-gray-400'}>Revert changes (Admin only)</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
