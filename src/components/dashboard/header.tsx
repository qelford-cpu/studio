"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download, Database } from "lucide-react";
import { ClearDataDialog } from "@/components/dashboard/clear-data-dialog";

type ConnectionStatus = "disconnected" | "connecting" | "connected" | "error";

interface DashboardHeaderProps {
  onConnect: (projectId: string) => void;
  status: ConnectionStatus;
  renderStatus: () => React.ReactNode;
  onExport: () => void;
  onClear: (startDate?: Date, endDate?: Date) => Promise<boolean>;
  projectId: string;
}

export function DashboardHeader({ onConnect, status, renderStatus, onExport, onClear, projectId }: DashboardHeaderProps) {
  const [inputValue, setInputValue] = useState("");

  const handleConnectClick = () => {
    if (inputValue) {
      onConnect(inputValue);
    }
  };

  return (
    <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">
          SensorFlow Dashboard
        </h1>
        <p className="text-muted-foreground">Real-time sensor data visualization</p>
      </div>

      <div className="w-full md:w-auto flex flex-col sm:flex-row items-start sm:items-center gap-2">
        <div className="w-full sm:w-auto flex flex-col gap-2">
          <div className="flex w-full max-w-sm items-center gap-2">
            <Input
              type="text"
              placeholder="Firebase Project ID"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleConnectClick()}
              disabled={status === "connecting"}
            />
            <Button onClick={handleConnectClick} disabled={!inputValue || status === "connecting"}>
              <Database className="mr-2 h-4 w-4" />
              Connect
            </Button>
          </div>
          <div className="pl-1">{renderStatus()}</div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onExport} disabled={status !== "connected"}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <ClearDataDialog onClear={onClear} disabled={status !== "connected"} />
        </div>
      </div>
    </header>
  );
}
