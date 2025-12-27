import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Customer, Employee, Product, SaleItem } from "@/types";
import { useToast } from "@/hooks/use-toast";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (sale: {
    customerId: string;
    employeeId: string;
    items: SaleItem[];
    total: number;
  }) => void;
  customers: Customer[];
  employees: Employee[];
  products: Product[];
}

const SalesModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onSubmit,
  customers,
  employees,
  products,
}) => {
  const [customerId, setCustomerId] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [items, setItems] = useState<SaleItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (!isOpen) {
      setCustomerId("");
      setEmployeeId("");
      setItems([]);
    }
  }, [isOpen]);

  const handleAddItem = () => {
    setItems([...items, { productId: "", quantity: 1, price: 0 }]);
  };

  const handleItemChange = (
    index: number,
    field: keyof SaleItem,
    value: string | number
  ) => {
    const updated = [...items];

    if (field === "productId") {
      updated[index].productId = value as string;
      // Auto-set the price based on selected product
      const selectedProduct = products.find((p) => p.id === value);
      updated[index].price = selectedProduct ? selectedProduct.price : 0;
    } else if (field === "quantity" || field === "price") {
      updated[index][field] = Number(value);
    } else {
      updated[index][field] = value;
    }

    setItems(updated);
  };

  const total = items.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0
  );

  const handleSubmit = () => {
    if (
      !customerId ||
      !employeeId ||
      items.length === 0 ||
      items.some((i) => !i.productId || i.quantity <= 0)
    ) {
      toast({
        title: "Error",
        description: "Please fill all fields correctly",
      });
      return;
    }
    onSubmit({ customerId, employeeId, items, total });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <DialogHeader>
          <DialogTitle>Add Sale</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="dark:text-gray-100">Customer</Label>
            <Select value={customerId} onValueChange={setCustomerId}>
              <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border dark:border-gray-700">
                <SelectValue placeholder="Select Customer" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
                {customers.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="dark:text-gray-100">Employee</Label>
            <Select value={employeeId} onValueChange={setEmployeeId}>
              <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border dark:border-gray-700">
                <SelectValue placeholder="Select Employee" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
                {employees.map((e) => (
                  <SelectItem key={e.id} value={e.id}>
                    {e.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <h3 className="font-medium dark:text-gray-100">Products</h3>
            {items.map((item, index) => (
              <div key={index} className="flex gap-2 items-center">
                <Select
                  value={item.productId}
                  onValueChange={(v) => handleItemChange(index, "productId", v)}
                >
                  <SelectTrigger className="w-36 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border dark:border-gray-700">
                    <SelectValue placeholder="Select Product" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
                    {products.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  placeholder="Qty"
                  value={item.quantity}
                  min={1}
                  onChange={(e) =>
                    handleItemChange(index, "quantity", e.target.value)
                  }
                  className="w-20 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border dark:border-gray-700"
                />
                <Input
                  type="number"
                  placeholder="Price"
                  value={item.price}
                  min={0}
                  onChange={(e) =>
                    handleItemChange(index, "price", e.target.value)
                  }
                  className="w-24 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border dark:border-gray-700"
                />
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddItem}
              className="dark:border-gray-600 dark:text-gray-100"
            >
              Add Product
            </Button>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium dark:text-gray-100">
              Total: GH₵{total}
            </span>
            <div className="space-x-2">
              <Button
                variant="outline"
                onClick={onClose}
                className="dark:border-gray-600 dark:text-gray-100"
              >
                Cancel
              </Button>
              <Button
                className="dark:bg-gray-700 dark:text-gray-100"
                onClick={handleSubmit}
              >
                Submit
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SalesModal;
