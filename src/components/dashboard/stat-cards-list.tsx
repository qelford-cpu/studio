"use client";

import type { SensorLog } from "@/types/sensor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Thermometer, Droplets, Sprout } from "lucide-react";

interface StatCardsListProps {
  latestReading: SensorLog | null;
}

const StatCard = ({ title, value, unit, icon, colorClass }: { title: string, value: string, unit: string, icon: React.ReactNode, colorClass: string }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <div className={colorClass}>{icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}{unit}</div>
      <p className="text-xs text-muted-foreground">Latest reading</p>
    </CardContent>
  </Card>
);

export function StatCardsList({ latestReading }: StatCardsListProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <StatCard
        title="Temperature"
        value={latestReading ? latestReading.temperature.toFixed(1) : "--"}
        unit="°C"
        icon={<Thermometer className="h-4 w-4" />}
        colorClass="text-primary"
      />
      <StatCard
        title="Humidity"
        value={latestReading ? latestReading.humidity.toFixed(1) : "--"}
        unit="%"
        icon={<Droplets className="h-4 w-4" />}
        colorClass="text-accent"
      />
      <StatCard
        title="Soil Moisture"
        value={latestReading ? latestReading.soil_moisture_percent.toFixed(1) : "--"}
        unit="%"
        icon={<Sprout className="h-4 w-4" />}
        colorClass="text-green-600"
      />
    </div>
  );
}
