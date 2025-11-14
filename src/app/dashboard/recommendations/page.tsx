import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

const products = [
    { id: '1', name: "Wireless Headphones", price: "$99.99", imageUrl: "https://picsum.photos/seed/201/400/300", imageHint: "headphones product" },
    { id: '2', name: "Sleek Smartwatch", price: "$199.99", imageUrl: "https://picsum.photos/seed/202/400/300", imageHint: "smartwatch product" },
    { id: '3', name: "Mechanical Keyboard", price: "$129.99", imageUrl: "https://picsum.photos/seed/203/400/300", imageHint: "keyboard product" },
    { id: '4', name: "Espresso Maker", price: "$79.99", imageUrl: "https://picsum.photos/seed/204/400/300", imageHint: "coffee maker" },
    { id: '5', name: "Leather Backpack", price: "$149.99", imageUrl: "https://picsum.photos/seed/205/400/300", imageHint: "backpack product" },
    { id: '6', name: "Smart Water Bottle", price: "$49.99", imageUrl: "https://picsum.photos/seed/206/400/300", imageHint: "water bottle" },
];

export default function RecommendationsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Product Recommendations</h1>
                    <p className="text-muted-foreground">Configure and preview the AI-powered recommendation engine.</p>
                </div>
                <Button>Save Changes</Button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <Card className="md:col-span-1">
                    <CardHeader>
                        <CardTitle>Engine Configuration</CardTitle>
                        <CardDescription>Adjust the recommendation model parameters.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="algorithm">Recommendation Algorithm</Label>
                            <Select defaultValue="hybrid">
                                <SelectTrigger id="algorithm">
                                    <SelectValue placeholder="Select algorithm" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="hybrid">Hybrid Two-Tower Model</SelectItem>
                                    <SelectItem value="collab">Collaborative Filtering</SelectItem>
                                    <SelectItem value="content">Content-Based</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Real-time Signal Weight</Label>
                            <Slider defaultValue={[50]} max={100} step={1} />
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>User History</span>
                                <span>Current Context</span>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="top-k">Number of Products (Top-K)</Label>
                            <Select defaultValue="10">
                                <SelectTrigger id="top-k">
                                    <SelectValue placeholder="Select number" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="5">5</SelectItem>
                                    <SelectItem value="10">10</SelectItem>
                                    <SelectItem value="20">20</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Live Preview</CardTitle>
                        <CardDescription>This is how the recommendation widget will appear on your site.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Carousel
                            opts={{
                                align: "start",
                                loop: true,
                            }}
                            className="w-full"
                        >
                            <CarouselContent>
                                {products.map((product) => (
                                    <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                                        <div className="p-1">
                                            <Card>
                                                <CardContent className="flex aspect-square items-center justify-center p-0 relative overflow-hidden rounded-lg">
                                                    <Image
                                                        src={product.imageUrl}
                                                        alt={product.name}
                                                        width={400}
                                                        height={300}
                                                        data-ai-hint={product.imageHint}
                                                        className="object-cover w-full h-full"
                                                    />
                                                </CardContent>
                                                <div className="p-4">
                                                    <h3 className="font-semibold">{product.name}</h3>
                                                    <p className="text-muted-foreground">{product.price}</p>
                                                </div>
                                            </Card>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious />
                            <CarouselNext />
                        </Carousel>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
