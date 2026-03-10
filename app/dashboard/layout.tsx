"use client"

import Navbar from "@/components/dashboard/Navbar";
import CustomToast from "@/components/ui/CustomToast";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <CustomToast />
    </div>
  );
}