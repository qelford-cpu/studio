"use client";

import type { SensorLog } from "@/types/sensor";
import { useState, useEffect, useMemo, useRef } from "react";
import {
  Thermometer,
  Droplets,
  Sprout,
  Loader,
  XCircle,
  CheckCircle2,
  AlertTriangle,
  ServerOff,
} from "lucide-react";
import { format } from "date-fns";

import { useToast } from "@/hooks/use-toast";
import { StatCardsList } from "@/components/dashboard/stat-cards-list";
import { ChartsGrid } from "@/components/dashboard/charts-grid";
import { SensorDataTable } from "@/components/dashboard/data-table";
import { DashboardHeader } from "@/components/dashboard/header";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

type ConnectionStatus = "disconnected" | "connecting" | "connected" | "error";

export default function DashboardPage() {
  const [projectId, setProjectId] = useState<string>("");
  const [data, setData] = useState<SensorLog[]>([]);
  const [status, setStatus] = useState<ConnectionStatus>("disconnected");
  const [error, setError] = useState<string | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);
  const { toast } = useToast();

  const handleConnect = (newProjectId: string) => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }
    setProjectId(newProjectId);
    setData([]);
    setStatus("connecting");
    setError(null);
  };

  useEffect(() => {
    if (status !== "connecting" || !projectId) {
      return;
    }

    const url = `https://${projectId}.firebaseio.com/sensor_logs.json?orderBy="$key"&limitToLast=100`;
    const eventSource = new EventSource(url);
    eventSourceRef.current = eventSource;

    eventSource.onopen = () => {
      setStatus("connected");
      setError(null);
    };

    eventSource.onmessage = (event) => {
      const { path, data: eventData } = JSON.parse(event.data);

      if (path === "/") {
        // 'put' event on initial connection
        const initialData = Object.values(eventData) as SensorLog[];
        initialData.sort((a, b) => b.timestamp - a.timestamp);
        setData(initialData);
      } else {
        // 'patch' event for new data
        const newLog = eventData as SensorLog;
        setData((prevData) => {
          // Avoid duplicates
          if (prevData.some((log) => log.timestamp === newLog.timestamp)) {
            return prevData;
          }
          const updatedData = [newLog, ...prevData];
          updatedData.sort((a, b) => b.timestamp - a.timestamp);
          return updatedData.slice(0, 100);
        });
      }
    };

    eventSource.onerror = () => {
      setStatus("error");
      setError("Connection failed. Check Project ID and permissions.");
      eventSource.close();
    };

    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }
      setStatus("disconnected");
    };
  }, [status, projectId]);

  const latestReading = useMemo(() => (data.length > 0 ? data[0] : null), [data]);

  const handleExport = async () => {
    if (!projectId) {
      toast({ variant: "destructive", title: "Not Connected", description: "Please connect to Firebase first." });
      return;
    }

    try {
      const response = await fetch(`https://${projectId}.firebaseio.com/sensor_logs.json`);
      if (!response.ok) throw new Error("Failed to fetch data for export.");
      
      const allData = await response.json();
      if (!allData) {
        toast({ title: "No Data", description: "There is no data to export." });
        return;
      }

      const logs: SensorLog[] = Object.values(allData);
      logs.sort((a, b) => b.timestamp - a.timestamp);

      const headers = "timestamp,datetime,temperature,humidity,soil_moisture_percent,soil_moisture_raw";
      const csvContent = logs
        .map(log => `${log.timestamp},"${log.datetime}",${log.temperature},${log.humidity},${log.soil_moisture_percent},${log.soil_moisture_raw}`)
        .join("\n");
      
      const blob = new Blob([headers + "\n" + csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      const timestamp = format(new Date(), "yyyyMMdd_HHmmss");
      link.setAttribute("download", `sensor_data_${timestamp}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

    } catch (e) {
      const error = e instanceof Error ? e.message : "An unknown error occurred during export.";
      toast({ variant: "destructive", title: "Export Failed", description: error });
    }
  };

  const handleClear = async (startDate?: Date, endDate?: Date) => {
    if (!projectId) {
      toast({ variant: "destructive", title: "Not Connected", description: "Please connect to Firebase first." });
      return false;
    }
    if (!startDate || !endDate) {
      toast({ variant: "destructive", title: "Invalid Date Range", description: "Please select a start and end date." });
      return false;
    }

    // Firebase requires start/end keys to be strings, so we use timestamps
    const startKey = String(Math.floor(startDate.getTime() / 1000));
    const endKey = String(Math.floor(endDate.getTime() / 1000));

    try {
        const url = `https://${projectId}.firebaseio.com/sensor_logs.json?orderBy="$key"&startAt="${startKey}"&endAt="${endKey}"`;
        const response = await fetch(url, { method: "DELETE" });
        if (!response.ok) throw new Error("Failed to clear data. Check Firebase rules.");
        toast({ title: "Success", description: "Selected data has been cleared." });
        // Manually refilter local data
        setData(d => d.filter(log => log.timestamp < parseInt(startKey, 10) || log.timestamp > parseInt(endKey, 10)));
        return true;
    } catch (e) {
        const error = e instanceof Error ? e.message : "An unknown error occurred.";
        toast({ variant: "destructive", title: "Clear Failed", description: error });
        return false;
    }
  };
  
  const renderStatus = () => {
    switch (status) {
      case "connecting":
        return <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader className="animate-spin h-4 w-4" />Connecting...</div>;
      case "connected":
        return <div className="flex items-center gap-2 text-sm text-green-600"><CheckCircle2 className="h-4 w-4" />Connected</div>;
      case "error":
        return <div className="flex items-center gap-2 text-sm text-destructive"><XCircle className="h-4 w-4" />Error</div>;
      case "disconnected":
      default:
        return <div className="flex items-center gap-2 text-sm text-muted-foreground"><ServerOff className="h-4 w-4" />Disconnected</div>;
    }
  };

  const renderContent = () => {
    if (status === "connecting") {
      return (
        <div className="grid gap-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Skeleton className="h-36" />
            <Skeleton className="h-36" />
            <Skeleton className="h-36" />
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Skeleton className="h-80" />
            <Skeleton className="h-80" />
          </div>
          <Skeleton className="h-96" />
        </div>
      );
    }
    
    if (status === "connected" && data.length > 0) {
      return (
        <div className="grid gap-6 animate-in fade-in-50">
          <StatCardsList latestReading={latestReading} />
          <ChartsGrid data={data} />
          <SensorDataTable data={data} />
        </div>
      );
    }

    if (status === "error") {
      return (
          <Card className="flex flex-col items-center justify-center p-8 text-center bg-destructive/10 border-destructive">
            <CardContent className="p-0">
              <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-destructive mb-2">Connection Error</h3>
              <p className="text-destructive/80">{error || "An unknown error occurred."}</p>
            </CardContent>
          </Card>
      );
    }
    
    return (
        <Card className="flex flex-col items-center justify-center p-8 text-center">
            <CardContent className="p-0">
                <ServerOff className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold">No Data to Display</h3>
                <p className="text-muted-foreground">Please connect to your Firebase project to see sensor data.</p>
            </CardContent>
        </Card>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto p-4 md:p-8">
        <DashboardHeader
          onConnect={handleConnect}
          status={status}
          renderStatus={renderStatus}
          onExport={handleExport}
          onClear={handleClear}
          projectId={projectId}
        />
        <main className="mt-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
