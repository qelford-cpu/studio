"use client";

import type { SensorLog } from "@/types/sensor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useMemo } from "react";

interface ChartsGridProps {
  data: SensorLog[];
}

export function ChartsGrid({ data }: ChartsGridProps) {
  const chartData = useMemo(() => {
    return data.map(log => ({
      ...log,
      datetime: new Date(log.timestamp * 1000).toLocaleTimeString(),
    })).reverse(); // Reverse for chronological order in charts
  }, [data]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Soil Moisture</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-72 w-full">
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="datetime" stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis unit="%" stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  content={({ active, payload, label }) =>
                    active && payload && payload.length ? (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                            <span className="font-bold text-muted-foreground">{label}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Moisture</span>
                            <span className="font-bold text-primary">{payload[0].value}%</span>
                          </div>
                        </div>
                      </div>
                    ) : null
                  }
                />
                <Line type="monotone" dataKey="soil_moisture_percent" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Temperature & Humidity</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-72 w-full">
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="datetime" stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" unit="°C" stroke="hsl(var(--primary))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" unit="%" stroke="hsl(var(--accent))" fontSize={12} tickLine={false} axisLine={false} />
                 <Tooltip
                  content={({ active, payload, label }) =>
                    active && payload && payload.length ? (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-3 gap-3">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                            <span className="font-bold text-muted-foreground">{label}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Temp</span>
                            <span className="font-bold" style={{color: 'hsl(var(--primary))'}}>{payload[0].value}°C</span>
                          </div>
                           <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Humidity</span>
                            <span className="font-bold" style={{color: 'hsl(var(--accent))'}}>{payload[1].value}%</span>
                          </div>
                        </div>
                      </div>
                    ) : null
                  }
                />
                <Legend />
                <Line yAxisId="left" name="Temp" type="monotone" dataKey="temperature" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                <Line yAxisId="right" name="Humidity" type="monotone" dataKey="humidity" stroke="hsl(var(--accent))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
