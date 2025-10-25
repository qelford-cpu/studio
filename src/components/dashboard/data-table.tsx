"use client";

import type { SensorLog } from "@/types/sensor";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SensorDataTableProps {
  data: SensorLog[];
}

export function SensorDataTable({ data }: SensorDataTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sensor Data Log</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96 w-full">
          <Table>
            <TableHeader className="sticky top-0 bg-card">
              <TableRow>
                <TableHead>Datetime</TableHead>
                <TableHead className="text-right">Temperature (°C)</TableHead>
                <TableHead className="text-right">Humidity (%)</TableHead>
                <TableHead className="text-right">Soil Moisture (%)</TableHead>
                <TableHead className="text-right">Soil Moisture (Raw)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((log) => (
                <TableRow key={log.timestamp}>
                  <TableCell className="font-medium">{log.datetime}</TableCell>
                  <TableCell className="text-right">{log.temperature.toFixed(1)}</TableCell>
                  <TableCell className="text-right">{log.humidity.toFixed(1)}</TableCell>
                  <TableCell className="text-right font-semibold text-primary">{log.soil_moisture_percent.toFixed(1)}</TableCell>
                  <TableCell className="text-right">{log.soil_moisture_raw}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
