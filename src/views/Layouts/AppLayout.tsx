import React from "react";
import { Outlet } from "react-router-dom";
import { AppSidebar } from "./Sidebar";
import { AppTopbar } from "./Topbar";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex bg-softSilver text-charcoal dark:bg-gray-950 dark:text-softSilver">
      <AppSidebar />
      <div className="flex flex-col flex-1 md:ml-64">
        <AppTopbar />
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-softSilver dark:bg-deepNavy">
          <Outlet />
        </main>
      </div>
    </div>
  );
}