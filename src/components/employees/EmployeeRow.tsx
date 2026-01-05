import { Edit2, Trash2 } from "lucide-react";
import type { EmployeeRowProps } from "../../types/employee.types";

const EmployeeRow = ({
  employee,
  onEdit,
  onDelete,
  onToggleStatus,
}: EmployeeRowProps) => {
  return (
    <tr className="hover:bg-gray-50">
      <td className="px-4 py-3 text-sm text-gray-700">{employee.id}</td>
      <td className="px-4 py-3">
        <img
          src={employee.profileImage}
          alt={employee.fullName}
          className="w-10 h-10 rounded-full object-cover"
        />
      </td>
      <td className="px-4 py-3 text-sm font-medium text-gray-900">
        {employee.fullName}
      </td>
      <td className="px-4 py-3 text-sm text-gray-700">{employee.gender}</td>
      <td className="px-4 py-3 text-sm text-gray-700">{employee.dob}</td>
      <td className="px-4 py-3 text-sm text-gray-700">{employee.state}</td>
      <td className="px-4 py-3">
        <button
          onClick={() => onToggleStatus(employee.id)}
          className={`px-3 py-1 rounded-full text-xs font-medium transition print:pointer-events-none ${
            employee.isActive
              ? "bg-green-100 text-green-700 hover:bg-green-200"
              : "bg-orange-100 text-orange-700 hover:bg-orange-200"
          }`}
        >
          {employee.isActive ? "Active" : "Inactive"}
        </button>
      </td>
      <td className="px-4 py-3 print:hidden">
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(employee)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            title="Edit"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(employee.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default EmployeeRow;
