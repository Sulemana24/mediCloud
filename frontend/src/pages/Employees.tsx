import React, { useEffect, useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Employee } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import EmployeeModal from "@/components/Products/EmployeeModal";
import axios from "axios";

// Set Axios default base URL
axios.defaults.baseURL = "http://localhost:5000";

const Employees: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const { user } = useAuth();
  const { toast } = useToast();
  const canManage = user?.role === "admin" || user?.role === "pharmacist";

  const [editingEmployee, setEditingEmployee] = useState<
    Employee | undefined
  >();
  const [showModal, setShowModal] = useState(false);

  // Fetch employees
  const fetchEmployees = async () => {
    try {
      const res = await axios.get<Employee[]>("/api/employees");
      const data = Array.isArray(res.data)
        ? res.data.map((emp) => ({
            ...emp,
            isActive: Boolean(emp.is_active),
          }))
        : [];
      setEmployees(data);
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to fetch employees" });
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Add or update employee
  const handleAddOrUpdate = async (emp: Employee) => {
    try {
      if (employees.some((e) => e.id === emp.id)) {
        // Update employee
        await axios.put(`/api/employees/${emp.id}`, {
          name: emp.name,
          email: emp.email,
          phone: emp.phone,
          role: emp.role,
          hire_date: emp.hireDate,
          is_active: emp.isActive ? 1 : 0,
        });
        toast({
          title: "Updated",
          description: "Employee updated successfully",
        });
      } else {
        // Add employee
        await axios.post("/api/employees", {
          name: emp.name,
          email: emp.email,
          phone: emp.phone,
          role: emp.role,
          hire_date: emp.hireDate,
          is_active: emp.isActive ? 1 : 0,
        });
        toast({ title: "Added", description: "Employee added successfully" });
      }
      setShowModal(false);
      fetchEmployees();
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Operation failed" });
    }
  };

  // Delete employee
  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`/api/employees/${id}`);
      toast({ title: "Deleted", description: "Employee removed" });
      fetchEmployees();
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to delete employee" });
    }
  };

  // Filter employees
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || emp.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Employees</h1>
          <p className="text-muted-foreground">
            View and manage pharmacy staff members
          </p>
        </div>
        {canManage && (
          <Button onClick={() => setShowModal(true)}>
            <Plus className="w-4 h-4 mr-2" /> Add Employee
          </Button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter by role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="pharmacist">Pharmacist</SelectItem>
            <SelectItem value="technician">Technician</SelectItem>
            <SelectItem value="cashier">Cashier</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-border rounded-md">
          <thead className="bg-muted">
            <tr className="text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Role</th>
              <th className="p-3">Hired</th>
              <th className="p-3">Status</th>
              {canManage && <th className="p-3">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp.id} className="border-t border-border">
                <td className="p-3">{emp.name}</td>
                <td className="p-3">{emp.email}</td>
                <td className="p-3">{emp.phone}</td>
                <td className="p-3 capitalize">{emp.role}</td>
                <td className="p-3">{emp.hireDate}</td>
                <td className="p-3">
                  {emp.isActive ? (
                    <span className="text-green-600 font-medium">Active</span>
                  ) : (
                    <span className="text-red-500 font-medium">Inactive</span>
                  )}
                </td>
                {canManage && (
                  <td className="p-3 space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingEmployee(emp);
                        setShowModal(true);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(emp.id)}
                    >
                      Delete
                    </Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredEmployees.length === 0 && (
        <div className="text-center py-10 text-muted-foreground">
          No employees found.
        </div>
      )}

      <EmployeeModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingEmployee(undefined);
        }}
        onSubmit={handleAddOrUpdate}
        initialData={editingEmployee}
      />
    </div>
  );
};

export default Employees;
