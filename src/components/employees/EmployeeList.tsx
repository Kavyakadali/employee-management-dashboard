import { useState } from "react";
import { Filter, Printer, Plus } from "lucide-react";
import type { Employee } from "../../types/employee.types";
import SearchBar from "../common/SearchBar";
import FilterPanel from "../common/FilterPanel";
import EmployeeTable from "./EmployeeTable";

interface EmployeeListProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onAddClick: () => void;
}

const EmployeeList = ({
  employees,
  onEdit,
  onDelete,
  onToggleStatus,
  onAddClick,
}: EmployeeListProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.fullName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesGender = !genderFilter || emp.gender === genderFilter;
    const matchesStatus =
      statusFilter === "" ||
      (statusFilter === "active" && emp.isActive) ||
      (statusFilter === "inactive" && !emp.isActive);
    return matchesSearch && matchesGender && matchesStatus;
  });

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 print:shadow-none">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 print:hidden">
        <h2 className="text-xl font-semibold text-gray-800">Employee List</h2>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
          >
            <Filter size={18} />
            Filters
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
          >
            <Printer size={18} />
            Print
          </button>
          <button
            onClick={onAddClick}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus size={18} />
            Add Employee
          </button>
        </div>
      </div>

      <div className="mb-6 space-y-4 print:hidden">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        {showFilters && (
          <FilterPanel
            genderFilter={genderFilter}
            statusFilter={statusFilter}
            onGenderChange={setGenderFilter}
            onStatusChange={setStatusFilter}
          />
        )}
      </div>

      <EmployeeTable
        employees={filteredEmployees}
        onEdit={onEdit}
        onDelete={onDelete}
        onToggleStatus={onToggleStatus}
      />
    </div>
  );
};

export default EmployeeList;
