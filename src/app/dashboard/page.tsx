import {
    Activity,
    ArrowUpRight,
    CircleUser,
    CreditCard,
    DollarSign,
    Menu,
    Package2,
    Search,
    Users,
    TrendingUp,
    BarChart,
  } from "lucide-react"
  
  import {
    Avatar,
    AvatarFallback,
    AvatarImage,
  } from "@/components/ui/avatar"
  import { Badge } from "@/components/ui/badge"
  import { Button } from "@/components/ui/button"
  import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { StatCard } from "@/components/dashboard/stat-card"
import { OverviewChart } from "@/components/charts/overview-chart"

  
  export default function Dashboard() {
    return (
        <>
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
                <StatCard
                    title="Total Revenue"
                    value="$45,231.89"
                    description="+20.1% from last month"
                    Icon={DollarSign}
                />
                <StatCard
                    title="Active Tenants"
                    value="+235"
                    description="+180.1% from last month"
                    Icon={Users}
                />
                <StatCard
                    title="AI-Driven Sales"
                    value="+12,234"
                    description="+19% from last month"
                    Icon={TrendingUp}
                />
                <StatCard
                    title="API Calls"
                    value="573M"
                    description="+201 since last hour"
                    Icon={Activity}
                />
            </div>
            <div className="mt-4 grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
                <div className="xl:col-span-2">
                    <OverviewChart />
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Tenant Activity</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-8">
                        <div className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                            <AvatarImage src="https://picsum.photos/seed/101/40/40" alt="Avatar" data-ai-hint="person portrait" />
                            <AvatarFallback>OM</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                            <p className="text-sm font-medium leading-none">
                            Olivia Martin
                            </p>
                            <p className="text-sm text-muted-foreground">
                            olivia.martin@email.com
                            </p>
                        </div>
                        <div className="ml-auto font-medium">+$1,999.00</div>
                        </div>
                        <div className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                            <AvatarImage src="https://picsum.photos/seed/102/40/40" alt="Avatar" data-ai-hint="person portrait" />
                            <AvatarFallback>JL</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                            <p className="text-sm font-medium leading-none">
                            Jackson Lee
                            </p>
                            <p className="text-sm text-muted-foreground">
                            jackson.lee@email.com
                            </p>
                        </div>
                        <div className="ml-auto font-medium">+$39.00</div>
                        </div>
                        <div className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                            <AvatarImage src="https://picsum.photos/seed/103/40/40" alt="Avatar" data-ai-hint="person portrait" />
                            <AvatarFallback>IN</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                            <p className="text-sm font-medium leading-none">
                            Isabella Nguyen
                            </p>
                            <p className="text-sm text-muted-foreground">
                            isabella.nguyen@email.com
                            </p>
                        </div>
                        <div className="ml-auto font-medium">+$299.00</div>
                        </div>
                        <div className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                            <AvatarImage src="https://picsum.photos/seed/104/40/40" alt="Avatar" data-ai-hint="person portrait" />
                            <AvatarFallback>WK</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                            <p className="text-sm font-medium leading-none">
                            William Kim
                            </p>
                            <p className="text-sm text-muted-foreground">
                            will@email.com
                            </p>
                        </div>
                        <div className="ml-auto font-medium">+$99.00</div>
                        </div>
                        <div className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                            <AvatarImage src="https://picsum.photos/seed/105/40/40" alt="Avatar" data-ai-hint="person portrait" />
                            <AvatarFallback>SD</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                            <p className="text-sm font-medium leading-none">
                            Sofia Davis
                            </p>
                            <p className="text-sm text-muted-foreground">
                            sofia.davis@email.com
                            </p>
                        </div>
                        <div className="ml-auto font-medium">+$39.00</div>
                        </div>
                    </CardContent>
                </Card>
            </div>
      </>
    )
  }
  