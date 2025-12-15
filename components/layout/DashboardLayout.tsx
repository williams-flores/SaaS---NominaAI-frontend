'use client';
import React from 'react';
import BackgroundBlobs from './BackgroundBlobs';
import Sidebar from './Sidebar';
import Header from './Header';
import type { ViewType } from '@/app/page';
import type { Company } from '@/types';

type DashboardLayoutProps = {
  children: React.ReactNode;
  view: ViewType;
  setView: (view: ViewType) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (isOpen: boolean) => void;
  onLogout: () => void;
  company: Company;
};

const DashboardLayout = ({
  children,
  view,
  setView,
  isSidebarOpen,
  setSidebarOpen,
  onLogout,
  company
}: DashboardLayoutProps) => {
  return (
    <div className="flex h-screen w-full font-sans overflow-hidden bg-background text-foregroundselection:bg-indigo-100 selection:text-indigo-900 transition-colors duration-500">
      <BackgroundBlobs />
      <Sidebar
        view={view}
        setView={setView}
        isSidebarOpen={isSidebarOpen}
        onLogout={onLogout}
      />

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative z-10 transition-all duration-300">
        <Header
          isSidebarOpen={isSidebarOpen}
          setSidebarOpen={setSidebarOpen}
          company={company}
        />

        <div className="flex-1 overflow-auto p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto animate-in fade-in zoom-in-95 duration-500">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
