import { useState, useEffect } from 'react';
import type { Employee } from '../types/employee.types';
import { getEmployees, saveEmployees, generateEmployeeId } from '../utils/storage';
import { INITIAL_EMPLOYEES } from '../constants/states';

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    const stored = getEmployees();
    if (stored.length > 0) {
      setEmployees(stored);
    } else {
      setEmployees(INITIAL_EMPLOYEES);
      saveEmployees(INITIAL_EMPLOYEES);
    }
  }, []);

  useEffect(() => {
    if (employees.length > 0) {
      saveEmployees(employees);
    }
  }, [employees]);

  const addEmployee = (employee: Employee) => {
    const newEmployee: Employee = {
      ...employee,
      id: generateEmployeeId(employees.length)
    };
    setEmployees([...employees, newEmployee]);
  };

  const updateEmployee = (employee: Employee) => {
    setEmployees(employees.map(emp => emp.id === employee.id ? employee : emp));
  };

  const deleteEmployee = (id: string) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const toggleEmployeeStatus = (id: string) => {
    setEmployees(employees.map(emp => 
      emp.id === id ? { ...emp, isActive: !emp.isActive } : emp
    ));
  };

  return {
    employees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    toggleEmployeeStatus
  };
};