import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, RefreshCw } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const sdkCode = `<script src="https://cdn.commerceai.io/sdk.js" async></script>
<script>
  window.onload = function() {
    const ai = new CommerceAI('pk_live_****************');
    ai.injectRecommendations('recommendation-widget', { userId: 'user_123' });
  };
</script>
<div id="recommendation-widget"></div>`;

const restCode = `fetch('https://api.commerceai.io/v1/recommend', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': 'sk_live_****************'
  },
  body: JSON.stringify({
    userId: 'user_123',
    context: {
      page: 'product_details',
      productId: 'prod_abc'
    }
  })
})
.then(res => res.json())
.then(data => console.log(data.products));`;

export default function IntegrationPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Integration & API</h1>
                <p className="text-muted-foreground">Integrate CommerceAI into your stack with our SDK and APIs.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>API Keys</CardTitle>
                    <CardDescription>Manage API keys for your tenant. Keep your secret key secure.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="publishable-key">Publishable Key (for SDK)</Label>
                        <div className="flex items-center gap-2">
                            <Input id="publishable-key" readOnly value="pk_live_xyz123abc456" />
                            <Button variant="outline" size="icon"><Copy className="h-4 w-4" /></Button>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="secret-key">Secret Key (for API)</Label>
                        <div className="flex items-center gap-2">
                            <Input id="secret-key" readOnly type="password" value="sk_live_xxxxxxxxxxxxxxxx" />
                            <Button variant="outline" size="icon"><Copy className="h-4 w-4" /></Button>
                            <Button variant="outline" size="icon"><RefreshCw className="h-4 w-4" /></Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Code Examples</CardTitle>
                    <CardDescription>Quick start guides for integrating our services.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="sdk" className="w-full">
                        <TabsList>
                            <TabsTrigger value="sdk">Frontend SDK</TabsTrigger>
                            <TabsTrigger value="rest">REST API</TabsTrigger>
                            <TabsTrigger value="graphql" disabled>GraphQL API</TabsTrigger>
                        </TabsList>
                        <TabsContent value="sdk" className="mt-4">
                            <p className="text-sm text-muted-foreground mb-2">
                                Add this to your HTML to inject a recommendation widget with a single line of code.
                            </p>
                            <div className="bg-muted rounded-md p-4 font-code text-sm relative">
                                <pre><code>{sdkCode}</code></pre>
                                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7"><Copy className="h-4 w-4" /></Button>
                            </div>
                        </TabsContent>
                        <TabsContent value="rest" className="mt-4">
                            <p className="text-sm text-muted-foreground mb-2">
                                Use our REST API for deep server-side integrations.
                            </p>
                            <div className="bg-muted rounded-md p-4 font-code text-sm relative">
                                <pre><code>{restCode}</code></pre>
                                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7"><Copy className="h-4 w-4" /></Button>
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
