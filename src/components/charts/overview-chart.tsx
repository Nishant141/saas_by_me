"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { ChartConfig } from "@/components/ui/chart"

const chartData = [
  { month: "January", totalRevenue: 186, aiRevenue: 80 },
  { month: "February", totalRevenue: 305, aiRevenue: 200 },
  { month: "March", totalRevenue: 237, aiRevenue: 120 },
  { month: "April", totalRevenue: 273, aiRevenue: 190 },
  { month: "May", totalRevenue: 209, aiRevenue: 130 },
  { month: "June", totalRevenue: 214, aiRevenue: 140 },
]

const chartConfig = {
  totalRevenue: {
    label: "Total Revenue",
    color: "hsl(var(--secondary-foreground))",
  },
  aiRevenue: {
    label: "AI-Driven Revenue",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function OverviewChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Overview</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
             <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tickFormatter={(value) => `$${value}k`}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="totalRevenue" fill="var(--color-totalRevenue)" radius={4} />
            <Bar dataKey="aiRevenue" fill="var(--color-aiRevenue)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
