import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Product } from "@/types/Product";

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Product) => void;
  initialData?: Product;
}

const ProductModal: React.FC<ProductModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [formData, setFormData] = useState<Product>({
    id: Date.now(), // temporary id for new products
    name: "",
    description: "",
    category: "",
    price: 0,
    quantity: 0,
    sold: 0,
    expiryDate: "",
    manufacturer: "",
    batchNumber: "",
    minStockLevel: 0,
  });

  useEffect(() => {
    if (initialData) {
      // ensure expiryDate is in YYYY-MM-DD
      const formattedDate = initialData.expiryDate
        ? new Date(initialData.expiryDate).toISOString().split("T")[0]
        : "";
      setFormData({ ...initialData, expiryDate: formattedDate });
    } else {
      setFormData({
        id: Date.now(),
        name: "",
        description: "",
        category: "",
        price: 0,
        quantity: 0,
        sold: 0,
        expiryDate: "",
        manufacturer: "",
        batchNumber: "",
        minStockLevel: 0,
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: ["price", "quantity", "sold", "minStockLevel"].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleSubmit = () => {
    if (
      !formData.name ||
      !formData.category ||
      !formData.expiryDate ||
      !formData.manufacturer ||
      !formData.batchNumber
    ) {
      alert("Please fill all required fields.");
      return;
    }

    onSubmit(formData);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Product" : "Add Product"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          {/* Name */}
          <div>
            <Label>Name *</Label>
            <Input name="name" value={formData.name} onChange={handleChange} />
          </div>

          {/* Category */}
          <div>
            <Label>Category *</Label>
            <Input
              name="category"
              value={formData.category}
              onChange={handleChange}
            />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Price & Quantity */}
          <div className="flex space-x-4">
            <div className="flex-1">
              <Label>Price *</Label>
              <Input
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div className="flex-1">
              <Label>Quantity</Label>
              <Input
                name="quantity"
                type="number"
                value={formData.quantity}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Sold & Min Stock Level */}
          <div className="flex space-x-4">
            <div className="flex-1">
              <Label>Sold</Label>
              <Input
                name="sold"
                type="number"
                value={formData.sold}
                onChange={handleChange}
              />
            </div>

            <div className="flex-1">
              <Label>Min Stock Level</Label>
              <Input
                name="minStockLevel"
                type="number"
                value={formData.minStockLevel}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Manufacturer & Batch Number */}
          <div className="flex space-x-4">
            <div className="flex-1">
              <Label>Manufacturer *</Label>
              <Input
                name="manufacturer"
                value={formData.manufacturer}
                onChange={handleChange}
              />
            </div>

            <div className="flex-1">
              <Label>Batch Number *</Label>
              <Input
                name="batchNumber"
                value={formData.batchNumber}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Expiry Date */}
          <div>
            <Label>Expiry Date *</Label>
            <Input
              name="expiryDate"
              type="date"
              value={formData.expiryDate}
              onChange={handleChange}
            />
          </div>
        </div>

        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {initialData ? "Update" : "Add"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;
