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
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { TrendingUp, TrendingDown } from "lucide-react";

const products = [
    { id: "PROD-001", name: "Wireless Headphones", currentPrice: 99.99, cost: 45.00, suggestedPrice: 104.99, stock: 150 },
    { id: "PROD-002", name: "Sleek Smartwatch", currentPrice: 199.99, cost: 90.00, suggestedPrice: 194.99, stock: 80 },
    { id: "PROD-003", name: "Mechanical Keyboard", currentPrice: 129.99, cost: 65.00, suggestedPrice: 139.99, stock: 200 },
    { id: "PROD-004", name: "Espresso Maker", currentPrice: 79.99, cost: 30.00, suggestedPrice: 89.99, stock: 50 },
    { id: "PROD-005", name: "Leather Backpack", currentPrice: 149.99, cost: 75.00, suggestedPrice: 149.99, stock: 120 },
    { id: "PROD-006", name: "Smart Water Bottle", currentPrice: 49.99, cost: 15.00, suggestedPrice: 54.99, stock: 300 },
];

const formatCurrency = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

export default function PricingPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Dynamic Pricing Engine</h1>
                    <p className="text-muted-foreground">Monitor and apply AI-suggested pricing to maximize revenue.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center space-x-2">
                        <Switch id="engine-status" defaultChecked />
                        <Label htmlFor="engine-status">Engine Active</Label>
                    </div>
                    <Button>Apply All Suggestions</Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Pricing Suggestions</CardTitle>
                    <CardDescription>Review the latest price adjustments recommended by the AI.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead className="text-right">Current Price</TableHead>
                                <TableHead className="text-right">Cost</TableHead>
                                <TableHead className="text-right">AI Suggested Price</TableHead>
                                <TableHead className="text-center">Change</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((product) => {
                                const change = product.suggestedPrice - product.currentPrice;
                                const changePercent = (change / product.currentPrice) * 100;
                                const isIncrease = change > 0;
                                const isDecrease = change < 0;

                                return (
                                    <TableRow key={product.id}>
                                        <TableCell>
                                            <div className="font-medium">{product.name}</div>
                                            <div className="text-sm text-muted-foreground">{product.id}</div>
                                        </TableCell>
                                        <TableCell className="text-right">{formatCurrency(product.currentPrice)}</TableCell>
                                        <TableCell className="text-right">{formatCurrency(product.cost)}</TableCell>
                                        <TableCell className="text-right font-semibold">{formatCurrency(product.suggestedPrice)}</TableCell>
                                        <TableCell className="text-center">
                                            {isIncrease && <Badge variant="secondary" className="text-green-600"><TrendingUp className="mr-1 h-4 w-4" /> +{changePercent.toFixed(1)}%</Badge>}
                                            {isDecrease && <Badge variant="secondary" className="text-red-600"><TrendingDown className="mr-1 h-4 w-4" /> {changePercent.toFixed(1)}%</Badge>}
                                            {!isIncrease && !isDecrease && <Badge variant="outline">No Change</Badge>}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="outline" size="sm" disabled={change === 0}>
                                                Apply
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
