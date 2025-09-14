"use client";
import React, { useEffect } from 'react';
import { useUser } from '@/hooks/use-user';
import { useRouter } from 'next/navigation';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, loading, router]);

  if (loading || !isAuthenticated) {
    return (
      <div className="flex min-h-screen w-full">
        <div className="hidden md:flex flex-col gap-4 border-r bg-background p-2 md:w-[256px]">
          <div className="p-2">
             <Skeleton className="h-8 w-32" />
          </div>
          <div className="flex flex-col gap-2 p-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        </div>
        <div className="flex-1">
          <header className="flex h-14 items-center gap-4 border-b bg-background p-4">
            <Skeleton className="h-8 w-8" />
            <div className="ml-auto flex items-center gap-2">
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          </header>
          <main className="p-6">
            <Skeleton className="h-64 w-full" />
          </main>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider defaultOpen>
        <div className="flex min-h-screen w-full bg-background">
          <DashboardSidebar />
          <SidebarInset className="flex flex-1 flex-col @container/main">
            <DashboardHeader />
            <main className="flex-1 overflow-y-auto p-4 md:p-6">
              {children}
            </main>
          </SidebarInset>
        </div>
    </SidebarProvider>
  );
}
