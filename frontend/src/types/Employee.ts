export interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "pharmacist" | "technician" | "cashier";
  hireDate: string;
  isActive: boolean;
}
