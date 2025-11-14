import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InventoryChart } from "@/components/charts/inventory-chart";
import { AlertCircle } from "lucide-react";

const products = [
    { id: "PROD-004", name: "Espresso Maker", stock: 50, daysLeft: 12, status: "low" },
    { id: "PROD-002", name: "Sleek Smartwatch", stock: 80, daysLeft: 25, status: "ok" },
    { id: "PROD-001", name: "Wireless Headphones", stock: 150, daysLeft: 45, status: "ok" },
    { id: "PROD-006", name: "Smart Water Bottle", stock: 300, daysLeft: 60, status: "ok" },
    { id: "PROD-003", name: "Mechanical Keyboard", stock: 200, daysLeft: 70, status: "ok" },
    { id: "PROD-005", name: "Leather Backpack", stock: 120, daysLeft: 90, status: "ok" },
];

export default function InventoryPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Inventory Demand Forecasting</h1>
                <p className="text-muted-foreground">Predict future demand and avoid stockouts with our time-series transformer model.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-3">
                    <InventoryChart />
                </div>
                <Card className="lg:col-span-3">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Stock Alerts</CardTitle>
                            <CardDescription>Products that require immediate attention based on forecast.</CardDescription>
                        </div>
                        <Button variant="outline">Create Purchase Order</Button>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead className="text-right">Current Stock</TableHead>
                                    <TableHead className="text-right">Est. Days of Stock Left</TableHead>
                                    <TableHead className="text-center">Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {products.map((product) => (
                                    <TableRow key={product.id} className={product.status === 'low' ? 'bg-destructive/10' : ''}>
                                        <TableCell>
                                            <div className="font-medium">{product.name}</div>
                                            <div className="text-sm text-muted-foreground">{product.id}</div>
                                        </TableCell>
                                        <TableCell className="text-right">{product.stock} units</TableCell>
                                        <TableCell className="text-right">{product.daysLeft} days</TableCell>
                                        <TableCell className="text-center">
                                            {product.status === "low" ? (
                                                <Badge variant="destructive" className="items-center">
                                                    <AlertCircle className="mr-1 h-3 w-3" />
                                                    Low Stock
                                                </Badge>
                                            ) : (
                                                <Badge variant="outline">OK</Badge>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
