"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Area, AreaChart } from "recharts"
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
    { date: "2024-01-01", actual: 32, forecast: 35 },
    { date: "2024-02-01", actual: 45, forecast: 42 },
    { date: "2024-03-01", actual: 28, forecast: 30 },
    { date: "2024-04-01", actual: 55, forecast: 50 },
    { date: "2024-05-01", actual: 62, forecast: 60 },
    { date: "2024-06-01", actual: 78, forecast: 75 },
    { date: "2024-07-01", forecast: 82 },
    { date: "2024-08-01", forecast: 70 },
    { date: "2024-09-01", forecast: 65 },
  ]

const chartConfig = {
  actual: {
    label: "Actual Sales",
    color: "hsl(var(--secondary-foreground))",
  },
  forecast: {
    label: "AI Forecast",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function InventoryChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Demand Forecast vs. Actual Sales</CardTitle>
        <CardDescription>Next 3 months forecast based on historical data.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <AreaChart
                accessibilityLayer
                data={chartData}
                margin={{
                left: 12,
                right: 12,
                }}
            >
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => {
                        const date = new Date(value)
                        return date.toLocaleDateString("en-US", {
                        month: "short",
                        })
                    }}
                />
                <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => `${value} units`}
                />
                <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Area
                    dataKey="actual"
                    type="natural"
                    fill="var(--color-actual)"
                    fillOpacity={0.4}
                    stroke="var(--color-actual)"
                    stackId="a"
                />
                <Area
                    dataKey="forecast"
                    type="natural"
                    fill="var(--color-forecast)"
                    fillOpacity={0.4}
                    stroke="var(--color-forecast)"
                    stackId="a"
                />
            </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
