export interface Employee {
  id: string;
  fullName: string;
  gender: string;
  dob: string;
  state: string;
  profileImage: string;
  isActive: boolean;
}

export interface LoginPageProps {
  onLogin: () => void;
}

export interface EmployeeFormProps {
  employee: Employee | null;
  onSave: (employee: Employee) => void;
  onCancel: () => void;
}

export interface ConfirmDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export interface StatCardProps {
  title: string;
  value: number;
  color: 'blue' | 'green' | 'orange';
}

export interface HeaderProps {
  onLogout: () => void;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export interface FilterPanelProps {
  genderFilter: string;
  statusFilter: string;
  onGenderChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export interface EmployeeTableProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export interface EmployeeRowProps {
  employee: Employee;
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}