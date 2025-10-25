"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";
import { Trash2, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ClearDataDialogProps {
  onClear: (startDate?: Date, endDate?: Date) => Promise<boolean>;
  disabled: boolean;
}

export function ClearDataDialog({ onClear, disabled }: ClearDataDialogProps) {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleClearConfirm = async () => {
    if (!startDate || !endDate) {
      toast({
        variant: "destructive",
        title: "Invalid Range",
        description: "Please select both a start and end date.",
      });
      return;
    }
    if (startDate > endDate) {
       toast({
        variant: "destructive",
        title: "Invalid Range",
        description: "Start date cannot be after end date.",
      });
      return;
    }

    const success = await onClear(startDate, endDate);
    if (success) {
      setOpen(false);
      setStartDate(undefined);
      setEndDate(undefined);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="sm" disabled={disabled}>
          <Trash2 className="mr-2 h-4 w-4" />
          Clear Data
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Clear Sensor Data</AlertDialogTitle>
          <AlertDialogDescription>
            Select a date range to permanently delete sensor data from Firebase. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="space-y-4 py-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="flex flex-col gap-2">
              <Label htmlFor="start-date">Start Date</Label>
              <DatePicker id="start-date" date={startDate} setDate={setStartDate} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="end-date">End Date</Label>
              <DatePicker id="end-date" date={endDate} setDate={setEndDate} />
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-destructive">
            <AlertTriangle className="h-5 w-5 mt-1 flex-shrink-0" />
            <p className="text-sm">
              Warning: You are about to permanently delete data. This action is irreversible.
            </p>
          </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleClearConfirm} className="bg-destructive hover:bg-destructive/90">
            Confirm & Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
