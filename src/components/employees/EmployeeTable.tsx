import { User } from "lucide-react";
import type { EmployeeTableProps } from "../../types/employee.types";
import EmployeeRow from "./EmployeeRow";

const EmployeeTable = ({
  employees,
  onEdit,
  onDelete,
  onToggleStatus,
}: EmployeeTableProps) => {
  if (employees.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <User size={48} className="mx-auto mb-4 opacity-50" />
        <p className="text-lg">No employees found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              ID
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Profile
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Full Name
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Gender
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Date of Birth
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              State
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Status
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 print:hidden">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {employees.map((employee) => (
            <EmployeeRow
              key={employee.id}
              employee={employee}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
