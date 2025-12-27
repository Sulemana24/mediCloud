export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  sold: number;
  description: string;
  category: string;
  expiryDate: string;
  manufacturer: string;
  batchNumber: string;
  minStockLevel: number;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: "admin" | "pharmacist" | "technician" | "cashier";
  phone: string;
  hireDate: string;
  isActive: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  registrationDate: string;
  totalPurchases: number;
}

export interface Sale {
  id: string;
  customerId: string;
  items: SaleItem[];
  total: number;
  date: string;
  employeeId: string;
}

export interface SaleItem {
  drugId: string;
  quantity: number;
  price: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Employee["role"];
  pharmacyName: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalSales: number;
  availableProducts: number;
  lowStockProducts: number;
  todaysSales: number;
  monthlyGrowth: number;
}
