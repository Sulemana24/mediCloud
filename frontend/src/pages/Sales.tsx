import React, { useState, useEffect } from "react";
import { Plus, Search } from "lucide-react";

import { Sale, SaleItem, Customer, Employee, Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";
import AddSaleModal from "@/components/Products/SalesModal";

const Sales: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();
  const [showModal, setShowModal] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [salesRes, custRes, empRes, prodRes] = await Promise.all([
          axios.get<Sale[]>("/api/sales"),
          axios.get<Customer[]>("/api/customers"),
          axios.get<Employee[]>("/api/employees"),
          axios.get<Product[]>("/api/products"),
        ]);

        setSales(salesRes.data);
        setCustomers(custRes.data);
        setEmployees(empRes.data);
        setProducts(prodRes.data);
      } catch (err) {
        console.error(err);
        toast({ title: "Error", description: "Failed to fetch data" });
      }
    };

    fetchData();
  }, []);

  const filteredSales = sales.filter((sale) =>
    sale.id.toString().toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCustomerName = (id: string) =>
    customers.find((c) => c.id === id)?.name || "Unknown";

  const getEmployeeName = (id: string) =>
    employees.find((e) => e.id === id)?.name || "Unknown";

  // Handle submitting a new sale
  const handleAddSale = async (sale: {
    customerId: string;
    employeeId: string;
    items: SaleItem[];
    total: number;
  }) => {
    try {
      await axios.post("/api/sales", sale);
      toast({ title: "Sale Added", description: "Sale recorded successfully" });

      // Refresh sales table
      const res = await axios.get<Sale[]>("/api/sales");
      setSales(res.data);
    } catch (err) {
      console.error(err);
      toast({ title: "Error", description: "Failed to add sale" });
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sales</h1>
          <p className="text-muted-foreground">
            View recent sales transactions
          </p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4 mr-2" /> Add Sale
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search sales by ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-border rounded-md">
          <thead className="bg-muted">
            <tr className="text-left">
              <th className="p-3">Sale ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Employee</th>
              <th className="p-3">Total</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredSales.map((sale) => (
              <tr key={sale.id} className="border-t border-border">
                <td className="p-3">{sale.id}</td>
                <td className="p-3">{getCustomerName(sale.customerId)}</td>
                <td className="p-3">{getEmployeeName(sale.employeeId)}</td>
                <td className="p-3">GH₵{Number(sale.total).toFixed(2)}</td>
                <td className="p-3">
                  {new Date(sale.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredSales.length === 0 && (
        <div className="text-center py-10 text-muted-foreground">
          No sales found.
        </div>
      )}

      {/* Add Sale Modal */}
      <AddSaleModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        customers={customers}
        employees={employees}
        products={products}
        onSubmit={handleAddSale}
      />
    </div>
  );
};

export default Sales;
