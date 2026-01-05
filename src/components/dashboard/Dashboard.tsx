import { useState } from "react";
import type  { Employee } from "../../types/employee.types";
import { useEmployees } from "../../hooks/useEmployees";
import Header from "../layout/Header";
import StatCard from "./StatCard";
import EmployeeList from "../employees/EmployeeList";
import EmployeeForm from "../employees/EmployeeForm";
import ConfirmDialog from "../common/ConfirmDialog";

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard = ({ onLogout }: DashboardProps) => {
  const {
    employees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    toggleEmployeeStatus,
  } = useEmployees();
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const activeCount = employees.filter((emp) => emp.isActive).length;
  const inactiveCount = employees.length - activeCount;

  const handleAddClick = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const handleEditClick = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleSave = (employee: Employee) => {
    if (editingEmployee) {
      updateEmployee(employee);
    } else {
      addEmployee(employee);
    }
    setShowForm(false);
    setEditingEmployee(null);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteConfirm(id);
  };

  const handleConfirmDelete = () => {
    if (deleteConfirm) {
      deleteEmployee(deleteConfirm);
      setDeleteConfirm(null);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingEmployee(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header onLogout={onLogout} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 print:hidden">
          <StatCard
            title="Total Employees"
            value={employees.length}
            color="blue"
          />
          <StatCard
            title="Active Employees"
            value={activeCount}
            color="green"
          />
          <StatCard
            title="Inactive Employees"
            value={inactiveCount}
            color="orange"
          />
        </div>

        <EmployeeList
          employees={employees}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
          onToggleStatus={toggleEmployeeStatus}
          onAddClick={handleAddClick}
        />
      </main>

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {deleteConfirm && (
        <ConfirmDialog
          message="Are you sure you want to delete this employee?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;
