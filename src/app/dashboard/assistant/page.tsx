"use client";

import { useState, useRef, useEffect, use } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, User, Bot, Loader } from "lucide-react";
import { aiShoppingAssistant, AiShoppingAssistantInput } from "@/ai/flows/ai-shopping-assistant";
import { cn } from "@/lib/utils";

type Message = {
    id: string;
    text: string;
    sender: 'user' | 'bot';
};

export default function AssistantPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { id: Date.now().toString(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const assistantInput: AiShoppingAssistantInput = { query: input };
            const result = await aiShoppingAssistant(assistantInput);
            const botMessage: Message = { id: (Date.now() + 1).toString(), text: result.answer, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("AI Shopping Assistant Error:", error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: "Sorry, I'm having trouble connecting. Please try again later.",
                sender: 'bot'
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [messages]);


    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">AI Shopping Assistant</h1>
                <p className="text-muted-foreground">Interact with the RAG-powered chatbot for customer support.</p>
            </div>
            <Card className="h-[70vh] flex flex-col">
                <CardHeader>
                    <CardTitle>Chat Playground</CardTitle>
                    <CardDescription>Test your AI assistant by asking product questions.</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 overflow-hidden">
                    <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
                        <div className="space-y-4">
                            {messages.length === 0 && (
                                <div className="flex items-center justify-center h-full text-muted-foreground">
                                    <p>Ask a question to start the conversation, e.g., "What are the best headphones for running?"</p>
                                </div>
                            )}
                            {messages.map((message) => (
                                <div key={message.id} className={cn("flex items-start gap-3", message.sender === 'user' ? "justify-end" : "")}>
                                    {message.sender === 'bot' && (
                                        <Avatar className="w-8 h-8">
                                            <AvatarFallback><Bot className="w-4 h-4" /></AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div className={cn("max-w-[75%] rounded-lg p-3 text-sm", message.sender === 'user' ? "bg-primary text-primary-foreground" : "bg-muted")}>
                                        {message.text}
                                    </div>
                                    {message.sender === 'user' && (
                                        <Avatar className="w-8 h-8">
                                            <AvatarFallback><User className="w-4 h-4" /></AvatarFallback>
                                        </Avatar>
                                    )}
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex items-start gap-3">
                                    <Avatar className="w-8 h-8">
                                        <AvatarFallback><Bot className="w-4 h-4" /></AvatarFallback>
                                    </Avatar>
                                    <div className="bg-muted rounded-lg p-3 flex items-center">
                                        <Loader className="w-4 h-4 animate-spin" />
                                    </div>
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </CardContent>
                <CardFooter>
                    <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
                        <Input
                            id="message"
                            placeholder="Type your message..."
                            className="flex-1"
                            autoComplete="off"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={isLoading}
                        />
                        <Button type="submit" size="icon" disabled={isLoading}>
                            <Send className="h-4 w-4" />
                            <span className="sr-only">Send</span>
                        </Button>
                    </form>
                </CardFooter>
            </Card>
        </div>
    );
}
