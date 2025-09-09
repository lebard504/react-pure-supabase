import React from "react";
import { DashboardProvider } from "@/components/Dashboard";
import { DashboardView } from "@/components/Dashboard/DashboardView";

export function DashboardPage() {
  return (
    <DashboardProvider>
      <DashboardView />
    </DashboardProvider>
  );
}