import React from "react";
import { Edit, Trash2, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/types/Product";
import { useAuth } from "@/contexts/AuthContext";

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (productId: string | number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onEdit,
  onDelete,
}) => {
  const { user } = useAuth();
  const canModify = user?.role === "admin" || user?.role === "pharmacist";
  const isLowStock = product.quantity <= product.minStockLevel;

  return (
    <Card
      className={`shadow-sm hover:shadow-md transition-shadow ${
        isLowStock ? "border-warning" : ""
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{product.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{product.category}</p>
          </div>
          {isLowStock && (
            <Badge
              variant="destructive"
              className="bg-warning text-warning-foreground"
            >
              <AlertTriangle className="w-3 h-3 mr-1" />
              Low Stock
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Description */}
        {product.description && (
          <p className="text-sm text-muted-foreground">{product.description}</p>
        )}

        {/* Key details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Price</p>
            <p className="font-semibold text-foreground">Ghc{product.price}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Available</p>
            <p
              className={`font-semibold ${
                isLowStock ? "text-warning" : "text-foreground"
              }`}
            >
              {product.quantity}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Sold</p>
            <p className="font-semibold text-foreground">{product.sold}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Min Stock Level</p>
            <p className="font-semibold text-foreground">
              {product.minStockLevel}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Batch</p>
            <p className="font-semibold text-foreground">
              {product.batchNumber}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Manufacturer</p>
            <p className="font-semibold text-foreground">
              {product.manufacturer}
            </p>
          </div>
        </div>

        {/* Expiry Date */}
        <div className="text-sm">
          <p className="text-muted-foreground">Expiry Date</p>
          <p className="font-semibold text-foreground">
            {new Date(product.expiryDate).toLocaleDateString()}
          </p>
        </div>

        {/* Actions */}
        {canModify && (
          <div className="flex space-x-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(product)}
              className="flex-1"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete(product.id)}
              className="flex-1"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductCard;
