"use client"

import { useState } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star, Smile, Frown, Meh, Loader } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { analyzeReviewSentiment, AnalyzeReviewSentimentInput, AnalyzeReviewSentimentOutput } from "@/ai/flows/analyze-review-sentiment";

const recentReviews = [
    { id: 1, author: "Alice", avatar: "101", product: "Wireless Headphones", rating: 5, text: "Absolutely amazing sound quality and comfort! Best purchase this year.", sentiment: "positive" as const, date: "2 days ago" },
    { id: 2, author: "Bob", avatar: "102", product: "Sleek Smartwatch", rating: 3, text: "The watch looks great, but the battery life is a bit disappointing.", sentiment: "neutral" as const, date: "3 days ago" },
    { id: 3, author: "Charlie", avatar: "103", product: "Mechanical Keyboard", rating: 1, text: "Arrived broken. The spacebar doesn't work at all. Very frustrating.", sentiment: "negative" as const, date: "5 days ago" },
];

const SentimentIcon = ({ sentiment }: { sentiment: 'positive' | 'negative' | 'neutral' }) => {
    switch (sentiment) {
        case 'positive': return <Smile className="h-4 w-4 text-green-500" />;
        case 'negative': return <Frown className="h-4 w-4 text-red-500" />;
        case 'neutral': return <Meh className="h-4 w-4 text-yellow-500" />;
    }
};

export default function ReviewsPage() {
    const [reviewText, setReviewText] = useState("");
    const [analysisResult, setAnalysisResult] = useState<AnalyzeReviewSentimentOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleAnalyze = async () => {
        if (!reviewText.trim()) return;
        setIsLoading(true);
        setAnalysisResult(null);
        try {
            const input: AnalyzeReviewSentimentInput = { reviewText };
            const result = await analyzeReviewSentiment(input);
            setAnalysisResult(result);
        } catch (error) {
            console.error("Sentiment Analysis Error:", error);
            // You can add toast notifications here for errors
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Review Sentiment Analysis</h1>
                <p className="text-muted-foreground">Understand customer feedback at scale with our fine-tuned LLM.</p>
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Analyze a Review</CardTitle>
                        <CardDescription>Paste a customer review to get an instant sentiment analysis.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid w-full gap-1.5">
                            <Label htmlFor="review-text">Review Text</Label>
                            <Textarea
                                placeholder="e.g., 'The product is great, but shipping was slow.'"
                                id="review-text"
                                value={reviewText}
                                onChange={(e) => setReviewText(e.target.value)}
                                rows={6}
                            />
                        </div>
                        <Button onClick={handleAnalyze} disabled={isLoading || !reviewText.trim()} className="w-full">
                            {isLoading ? <Loader className="w-4 h-4 animate-spin" /> : "Analyze Sentiment"}
                        </Button>
                        {analysisResult && (
                            <Card className="bg-muted/50">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-lg">
                                        <SentimentIcon sentiment={analysisResult.sentiment} />
                                        Result: <span className="capitalize">{analysisResult.sentiment}</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <Label>Confidence</Label>
                                        <Progress value={analysisResult.confidence * 100} className="h-2" />
                                        <p className="text-xs text-muted-foreground mt-1 text-right">{(analysisResult.confidence * 100).toFixed(0)}% confident</p>
                                    </div>
                                    {analysisResult.reason && (
                                        <div>
                                            <Label>Reasoning</Label>
                                            <p className="text-sm text-muted-foreground">{analysisResult.reason}</p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        )}
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Recent Reviews</CardTitle>
                        <CardDescription>A stream of the latest product reviews and their AI-analyzed sentiment.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Author</TableHead>
                                    <TableHead>Review</TableHead>
                                    <TableHead className="text-center">Sentiment</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentReviews.map((review) => (
                                    <TableRow key={review.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Avatar className="h-8 w-8">
                                                    <AvatarImage src={`https://picsum.photos/seed/${review.avatar}/40/40`} alt={review.author} data-ai-hint="person portrait" />
                                                    <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <span className="font-medium">{review.author}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <p className="font-medium">{review.product}</p>
                                            <p className="text-sm text-muted-foreground truncate max-w-xs">{review.text}</p>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Badge variant={review.sentiment === 'positive' ? 'default' : review.sentiment === 'negative' ? 'destructive' : 'secondary'} className="capitalize items-center gap-1 bg-opacity-20">
                                                <SentimentIcon sentiment={review.sentiment} />
                                                {review.sentiment}
                                            </Badge>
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
