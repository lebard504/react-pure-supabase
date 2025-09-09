import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Drawer } from "flowbite-react";
import { AppTopbar } from "./views/Layouts/Topbar";
import { AppSidebar } from "./views/Layouts/Sidebar";

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-softSilver text-charcoal dark:bg-gray-950 dark:text-softSilver">
      <div className="hidden md:block">
        <AppSidebar variant="desktop" />
      </div>

      <div className="flex flex-col flex-1 md:ml-64">
        <AppTopbar onOpenMobile={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-softSilver dark:bg-darkBackground">
          <Outlet />
        </main>
      </div>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        position="left"
        className="!bg-transparent !p-0"
      >
        <div className="h-screen w-80 !bg-mintGreen dark:!bg-deepNavy">
          <AppSidebar variant="mobile" onNavigate={() => setMobileOpen(false)} />
        </div>
      </Drawer>
    </div>
  );
}