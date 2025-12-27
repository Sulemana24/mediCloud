import React from "react";
import {
  DollarSign,
  ShoppingCart,
  Package,
  AlertTriangle,
  TrendingUp,
  Users,
} from "lucide-react";
import StatsCard from "@/components/Dashboard/StatsCard";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { mockDashboardStats, mockDrugs } from "@/data/mockData";

const Dashboard: React.FC = () => {
  const lowStockProducts = mockDrugs.filter(
    (drug) => drug.quantity <= drug.minStockLevel
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your pharmacy operations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Revenue"
          value={`GH₵${mockDashboardStats.totalRevenue.toLocaleString()}`}
          change="+12.5% from last month"
          icon={DollarSign}
          trend="up"
        />
        <StatsCard
          title="Total Sales"
          value={mockDashboardStats.totalSales.toString()}
          change="+8 today"
          icon={ShoppingCart}
          trend="up"
        />
        <StatsCard
          title="Available Products"
          value={mockDashboardStats.availableProducts.toString()}
          icon={Package}
        />
        <StatsCard
          title="Low Stock Alerts"
          value={lowStockProducts.length.toString()}
          icon={AlertTriangle}
          trend={lowStockProducts.length > 0 ? "down" : "neutral"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-warning" />
              Low Stock Alerts
            </CardTitle>
            <CardDescription>
              Products that need to be restocked
            </CardDescription>
          </CardHeader>
          <CardContent>
            {lowStockProducts.length === 0 ? (
              <p className="text-muted-foreground">
                All products are well stocked!
              </p>
            ) : (
              <div className="space-y-3">
                {lowStockProducts.map((drug) => (
                  <div
                    key={drug.id}
                    className="flex items-center justify-between p-3 bg-warning/10 rounded-lg border border-warning/20"
                  >
                    <div>
                      <p className="font-medium text-foreground">{drug.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Only {drug.quantity} left
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-warning font-semibold">
                        Low Stock
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Min: {drug.minStockLevel}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-success" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest transactions and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Sale completed</p>
                  <p className="text-xs text-muted-foreground">
                    Paracetamol 500mg sold to John Anderson
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">2 min ago</p>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Stock updated</p>
                  <p className="text-xs text-muted-foreground">
                    Vitamin D3 restocked with 50 units
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">1 hour ago</p>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">New customer</p>
                  <p className="text-xs text-muted-foreground">
                    Maria Garcia registered
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">3 hours ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
