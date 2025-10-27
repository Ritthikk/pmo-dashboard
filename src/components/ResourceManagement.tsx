import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Search, Plus, Download, Edit, Filter } from 'lucide-react';
import { mockEmployees } from '../data/mockData';
import { Employee } from '../types';
import { ScrollArea } from './ui/scroll-area';
import { AddResourceModal } from './AddResourceModal';
import { EditResourceModal } from './EditResourceModal';
import { useTheme } from '../context/ThemeContext';
import { cn } from './ui/utils';

interface ResourceManagementProps {
  userRole: 'admin' | 'manager';
}

export function ResourceManagement({ userRole }: ResourceManagementProps) {
  const { theme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterSkill, setFilterSkill] = useState('all');
  const [filterPod, setFilterPod] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  // Get all unique values for filters
  const allRoles = Array.from(new Set(mockEmployees.map(e => e.role)));
  const allSkills = Array.from(new Set(mockEmployees.flatMap(e => e.skillSet))).sort();
  const allPods = Array.from(new Set(mockEmployees.map(e => e.pod)));

  // Filter employees
  const filteredEmployees = mockEmployees.filter(emp => {
    const matchesSearch = 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.skillSet.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesRole = filterRole === 'all' || emp.role === filterRole;
    const matchesSkill = filterSkill === 'all' || emp.skillSet.includes(filterSkill);
    const matchesPod = filterPod === 'all' || emp.pod === filterPod;

    return matchesSearch && matchesRole && matchesSkill && matchesPod;
  });

  const handleExport = () => {
    alert('Exporting to Excel...');
  };

  const getRoleBadgeColor = (role: string) => {
    if (theme === 'light') {
      const colors: Record<string, string> = {
        'Manager': 'bg-purple-100 text-purple-700 border-purple-200',
        'Senior Consultant': 'bg-blue-100 text-blue-700 border-blue-200',
        'Consultant': 'bg-teal-100 text-teal-700 border-teal-200',
        'Analyst': 'bg-green-100 text-green-700 border-green-200',
      };
      return colors[role] || 'bg-gray-100 text-gray-700 border-gray-200';
    } else {
      const colors: Record<string, string> = {
        'Manager': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
        'Senior Consultant': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
        'Consultant': 'bg-teal-500/20 text-teal-300 border-teal-500/30',
        'Analyst': 'bg-green-500/20 text-green-300 border-green-500/30',
      };
      return colors[role] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={cn(
            "text-2xl mb-1",
            theme === 'light' ? 'text-gray-900' : 'text-white'
          )}>Resource Management</h1>
          <p className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>
            Manage employee allocation, skills, and project assignments
          </p>
        </div>
        <div className="flex gap-3">
          {userRole === 'admin' && (
            <>
              <Button 
                onClick={handleExport}
                variant="outline"
                className={cn(
                  "gap-2",
                  theme === 'light'
                    ? "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                    : "bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
                )}
              >
                <Download className="w-4 h-4" />
                Export to Excel
              </Button>
              <Button 
                onClick={() => setShowAddModal(true)}
                className={cn(
                  "gap-2",
                  theme === 'light'
                    ? "bg-[#86BC25] hover:bg-[#76a820] text-white"
                    : "bg-[#00A3A3] hover:bg-[#008a8a] text-white"
                )}
              >
                <Plus className="w-4 h-4" />
                Add Resource
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Filters */}
      <Card className={cn(
        "p-4",
        theme === 'light'
          ? "bg-white border-gray-200"
          : "bg-gradient-to-br from-gray-900 to-gray-900/50 border-gray-800"
      )}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by name, email, or skill..."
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

          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className={cn(
              theme === 'light'
                ? "bg-gray-50 border-gray-200 text-gray-900"
                : "bg-gray-800/50 border-gray-700 text-white"
            )}>
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by Role" />
            </SelectTrigger>
            <SelectContent className={theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-900 border-gray-700'}>
              <SelectItem value="all" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>All Roles</SelectItem>
              {allRoles.map(role => (
                <SelectItem key={role} value={role} className={theme === 'light' ? 'text-gray-900' : 'text-white'}>{role}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterSkill} onValueChange={setFilterSkill}>
            <SelectTrigger className={cn(
              theme === 'light'
                ? "bg-gray-50 border-gray-200 text-gray-900"
                : "bg-gray-800/50 border-gray-700 text-white"
            )}>
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by Skill" />
            </SelectTrigger>
            <SelectContent className={theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-900 border-gray-700'}>
              <SelectItem value="all" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>All Skills</SelectItem>
              {allSkills.map(skill => (
                <SelectItem key={skill} value={skill} className={theme === 'light' ? 'text-gray-900' : 'text-white'}>{skill}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterPod} onValueChange={setFilterPod}>
            <SelectTrigger className={cn(
              theme === 'light'
                ? "bg-gray-50 border-gray-200 text-gray-900"
                : "bg-gray-800/50 border-gray-700 text-white"
            )}>
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by Pod" />
            </SelectTrigger>
            <SelectContent className={theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-900 border-gray-700'}>
              <SelectItem value="all" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>All Pods</SelectItem>
              {allPods.map(pod => (
                <SelectItem key={pod} value={pod} className={theme === 'light' ? 'text-gray-900' : 'text-white'}>{pod}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Results Count */}
      <div className={cn(
        "text-sm",
        theme === 'light' ? 'text-gray-600' : 'text-gray-400'
      )}>
        Showing {filteredEmployees.length} of {mockEmployees.length} employees
      </div>

      {/* Table */}
      <Card className={cn(
        theme === 'light'
          ? "bg-white border-gray-200"
          : "bg-gradient-to-br from-gray-900 to-gray-900/50 border-gray-800"
      )}>
        <div className="overflow-x-auto">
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
                  <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Name</TableHead>
                  <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Email</TableHead>
                  <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Contact</TableHead>
                  <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Role</TableHead>
                  <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Pod</TableHead>
                  <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Skills</TableHead>
                  <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Start Date</TableHead>
                  <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>End Date</TableHead>
                  <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>HR</TableHead>
                  <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Promo Year</TableHead>
                  {userRole === 'admin' && <TableHead className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Actions</TableHead>}
                </TableRow>
              </TableHeader>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow 
                  key={employee.id} 
                  className={cn(
                    theme === 'light'
                      ? 'border-gray-200 hover:bg-gray-50'
                      : 'border-gray-800 hover:bg-gray-800/30'
                  )}
                >
                  <TableCell className={theme === 'light' ? 'text-gray-900' : 'text-white'}>{employee.name}</TableCell>
                  <TableCell className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>{employee.email}</TableCell>
                  <TableCell className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>{employee.contact}</TableCell>
                  <TableCell>
                    <Badge className={getRoleBadgeColor(employee.role)}>
                      {employee.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      employee.pod === 'Bench' 
                        ? theme === 'light' 
                          ? 'bg-orange-100 text-orange-700 border-orange-200' 
                          : 'bg-orange-500/20 text-orange-300 border-orange-500/30'
                        : theme === 'light'
                          ? 'bg-[#86BC25]/10 text-[#76a820] border-[#86BC25]/30'
                          : 'bg-[#00A3A3]/20 text-[#00A3A3] border-[#00A3A3]/30'
                    }>
                      {employee.pod}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {employee.skillSet.slice(0, 3).map(skill => (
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
                  </TableCell>
                  <TableCell className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>{employee.startDate}</TableCell>
                  <TableCell className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>
                    {employee.actualEndDate || employee.endDate}
                    {!employee.isActive && (
                      <Badge className={cn(
                        "ml-2",
                        theme === 'light'
                          ? 'bg-red-100 text-red-700 border-red-200'
                          : 'bg-red-500/20 text-red-300 border-red-500/30'
                      )}>
                        Ended
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>{employee.hr}</TableCell>
                  <TableCell className={theme === 'light' ? 'text-gray-600' : 'text-gray-400'}>{employee.promoYear}</TableCell>
                  {userRole === 'admin' && (
                    <TableCell>
                      <Button
                        onClick={() => setEditingEmployee(employee)}
                        variant="ghost"
                        size="sm"
                        className={cn(
                          "gap-2",
                          theme === 'light'
                            ? 'text-[#86BC25] hover:text-[#76a820] hover:bg-[#86BC25]/10'
                            : 'text-[#00A3A3] hover:text-[#008a8a] hover:bg-[#00A3A3]/10'
                        )}
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
        </div>
      </Card>

      {/* Modals */}
      {showAddModal && <AddResourceModal onClose={() => setShowAddModal(false)} />}
      {editingEmployee && <EditResourceModal employee={editingEmployee} onClose={() => setEditingEmployee(null)} />}
    </div>
  );
}
