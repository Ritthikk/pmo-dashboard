import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Employee } from '../types';
import { useTheme } from '../context/ThemeContext';
import { cn } from './ui/utils';

interface EditResourceModalProps {
  employee: Employee;
  onClose: () => void;
}

export function EditResourceModal({ employee, onClose }: EditResourceModalProps) {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: employee.name,
    email: employee.email,
    contact: employee.contact,
    role: employee.role,
    portfolio: employee.portfolio,
    offering: employee.offering,
    startDate: employee.startDate,
    endDate: employee.endDate,
    actualEndDate: employee.actualEndDate,
    pod: employee.pod,
    skillSet: employee.skillSet.join(', '),
    hr: employee.hr,
    promoYear: employee.promoYear
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updating resource:', formData);
    alert('Resource updated successfully! Check Edit History for changes.');
    onClose();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className={cn(
        "max-w-2xl max-h-[90vh] overflow-y-auto",
        theme === 'light'
          ? "bg-white border-gray-200 text-gray-900"
          : "bg-gray-900 border-gray-800 text-white"
      )}>
        <DialogHeader>
          <DialogTitle className="text-xl">Edit Resource: {employee.name}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Full Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Contact</Label>
              <Input
                id="contact"
                value={formData.contact}
                onChange={(e) => setFormData({...formData, contact: e.target.value})}
                className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Role</Label>
              <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
                <SelectTrigger className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-900 border-gray-700'}>
                  <SelectItem value="Analyst" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Analyst</SelectItem>
                  <SelectItem value="Consultant" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Consultant</SelectItem>
                  <SelectItem value="Senior Consultant" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Senior Consultant</SelectItem>
                  <SelectItem value="Manager" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Manager</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="offering" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Offering</Label>
              <Select value={formData.offering} onValueChange={(value) => setFormData({...formData, offering: value})}>
                <SelectTrigger className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-900 border-gray-700'}>
                  <SelectItem value="Analytics & AI" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Analytics & AI</SelectItem>
                  <SelectItem value="Cloud Engineering" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Cloud Engineering</SelectItem>
                  <SelectItem value="Data Engineering" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Data Engineering</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="pod" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Pod</Label>
              <Select value={formData.pod} onValueChange={(value) => setFormData({...formData, pod: value})}>
                <SelectTrigger className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-900 border-gray-700'}>
                  <SelectItem value="Dell-Analytics" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Dell-Analytics</SelectItem>
                  <SelectItem value="Dell-Cloud" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Dell-Cloud</SelectItem>
                  <SelectItem value="Dell-Data" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Dell-Data</SelectItem>
                  <SelectItem value="Bench" className={theme === 'light' ? 'text-gray-900' : 'text-white'}>Bench</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="startDate" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="actualEndDate" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Actual End Date</Label>
              <Input
                id="actualEndDate"
                type="date"
                value={formData.actualEndDate}
                onChange={(e) => setFormData({...formData, actualEndDate: e.target.value})}
                className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hr" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>HR Contact</Label>
              <Input
                id="hr"
                value={formData.hr}
                onChange={(e) => setFormData({...formData, hr: e.target.value})}
                className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="promoYear" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Promo Year</Label>
              <Input
                id="promoYear"
                type="number"
                value={formData.promoYear}
                onChange={(e) => setFormData({...formData, promoYear: parseInt(e.target.value)})}
                className={cn(
                  theme === 'light'
                    ? "bg-gray-50 border-gray-200 text-gray-900"
                    : "bg-gray-800/50 border-gray-700 text-white"
                )}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="skillSet" className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Skill Set (comma-separated)</Label>
            <Input
              id="skillSet"
              value={formData.skillSet}
              onChange={(e) => setFormData({...formData, skillSet: e.target.value})}
              className={cn(
                theme === 'light'
                  ? "bg-gray-50 border-gray-200 text-gray-900"
                  : "bg-gray-800/50 border-gray-700 text-white"
              )}
            />
          </div>

          <DialogFooter>
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose} 
              className={cn(
                theme === 'light'
                  ? "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                  : "bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800"
              )}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className={cn(
                theme === 'light'
                  ? "bg-[#86BC25] hover:bg-[#76a820] text-white"
                  : "bg-[#00A3A3] hover:bg-[#008a8a] text-white"
              )}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
