export interface SaleItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Sale {
  id: string;
  customerId?: string;
  employeeId: string;
  items: SaleItem[];
  total: number;
  date: string;
}
