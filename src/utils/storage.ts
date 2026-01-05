import type { Employee } from '../types/employee.types';

const STORAGE_KEY = 'employees';

export const getEmployees = (): Employee[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveEmployees = (employees: Employee[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
};

export const generateEmployeeId = (currentCount: number): string => {
  return `EMP${String(currentCount + 1).padStart(3, '0')}`;
};