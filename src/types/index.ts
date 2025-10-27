export type UserRole = 'admin' | 'manager';

export interface Employee {
  id: string;
  name: string;
  email: string;
  contact: string;
  role: string;
  portfolio: string;
  offering: string;
  startDate: string;
  endDate: string;
  actualEndDate: string;
  pod: string;
  skillSet: string[];
  hr: string;
  promoYear: number;
  isActive: boolean;
}

export interface EditLog {
  id: string;
  employeeId: string;
  employeeName: string;
  field: string;
  previousValue: string;
  newValue: string;
  editedBy: string;
  timestamp: string;
}

export interface KPI {
  label: string;
  value: number;
  change?: string;
  icon: string;
}

export interface Requirement {
  id: string;
  skillSet: string;
  experienceLevel: string;
  pod: string;
  count: number;
  priority: 'high' | 'medium' | 'low';
}
