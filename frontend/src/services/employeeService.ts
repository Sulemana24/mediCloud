import { Employee } from "@/types";

const API_URL = "http://localhost:5000/api/employees";

// Get all employees
export const getEmployees = async (): Promise<Employee[]> => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch employees");
  return res.json();
};

// Add a new employee
export const addEmployee = async (
  employee: Omit<Employee, "id">
): Promise<Employee> => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  if (!res.ok) throw new Error("Failed to add employee");
  return res.json();
};

// Update an employee
export const updateEmployee = async (
  id: string,
  employee: Partial<Employee>
): Promise<Employee> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  if (!res.ok) throw new Error("Failed to update employee");
  return res.json();
};

// Delete an employee
export const deleteEmployee = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete employee");
};
