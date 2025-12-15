'use client';
import React, { useState } from 'react';

// Import Types
import type { Employee, Company, SystemConfig, PayrollItem } from '@/types';
export type ViewType = 'dashboard' | 'employees' | 'payroll' | 'history' | 'ai' | 'settings' | 'reports';

// Import Data & Utils
import { initialCompany, initialConfig, initialEmployees, initialHistory } from '@/lib/data';
import { calculatePayrollLogic } from '@/lib/utils';

// Import Layouts
import DashboardLayout from '@/components/layout/DashboardLayout';
import LandingPage from '@/components/landing/LandingPage';

// Import Module Components
import Dashboard from '@/components/modules/Dashboard';
import EmployeesModule from '@/components/modules/EmployeesModule';
import SettingsModule from '@/components/modules/SettingsModule';
import ReportsModule from '@/components/modules/ReportsModule';
import PayrollModule from '@/components/modules/PayrollModule';
import AIModule from '@/components/modules/AIModule';
import HistoryModule from '@/components/modules/History';

export default function Home() {
  // --- STATE MANAGEMENT ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [view, setView] = useState<ViewType>('dashboard');
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [payrollHistory, setPayrollHistory] = useState<PayrollItem[]>(initialHistory);
  const [company, setCompany] = useState<Company>(initialCompany);
  const [config, setConfig] = useState<SystemConfig>(initialConfig);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  // --- RENDER LOGIC ---

  if (!isAuthenticated) {
    return <LandingPage onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <Dashboard employees={employees} payrollHistory={payrollHistory} company={company} config={config} setView={setView} />;
      case 'employees':
        return <EmployeesModule employees={employees} setEmployees={setEmployees} />;
      case 'settings':
        return <SettingsModule config={config} setConfig={setConfig} />;
      case 'reports':
        return <ReportsModule />;
      case 'payroll':
        return <PayrollModule employees={employees} config={config} payrollHistory={payrollHistory} setPayrollHistory={setPayrollHistory} />;
      case 'ai':
        return <AIModule employees={employees} config={config} />;
      case 'history':
        return <HistoryModule payrollHistory={payrollHistory} employees={employees} />;
      default:
        return <Dashboard employees={employees} payrollHistory={payrollHistory} company={company} config={config} />;
    }
  };

  return (
    <DashboardLayout
      view={view}
      setView={setView}
      isSidebarOpen={isSidebarOpen}
      setSidebarOpen={setSidebarOpen}
      onLogout={() => setIsAuthenticated(false)}
      company={company}
    >
      {renderView()}
    </DashboardLayout>
  );
}
