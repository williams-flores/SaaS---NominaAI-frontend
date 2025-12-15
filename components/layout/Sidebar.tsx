'use client';
import React from 'react';
import {
  Users,
  Building2,
  Calculator,
  History,
  Bot,
  LogOut,
  Settings,
  FileBarChart,
} from 'lucide-react';
import type { ViewType } from '@/app/page'; // We will create this type in page.tsx

const menuItems = [
  { id: 'dashboard', icon: Building2, label: 'Panel' },
  { id: 'employees', icon: Users, label: 'Empleados' },
  { id: 'payroll', icon: Calculator, label: 'Nómina' },
  { id: 'reports', icon: FileBarChart, label: 'Reportes' },
  { id: 'settings', icon: Settings, label: 'Configuración' },
  { id: 'history', icon: History, label: 'Historial' },
  { id: 'ai', icon: Bot, label: 'Asistente IA' },
];

type SidebarProps = {
  view: ViewType;
  setView: (view: ViewType) => void;
  isSidebarOpen: boolean;
  onLogout: () => void;
};

const Sidebar = ({ view, setView, isSidebarOpen, onLogout }: SidebarProps) => {
  return (
    <aside
      className={`${isSidebarOpen ? 'w-72' : 'w-[88px]'} transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] flex flex-col z-20 relative bg-white border-r border-primary`}
    >
      <div className="p-6 flex items-center gap-4 h-20 border-b border-primary">
        <div className="w-10 h-10 from-indigo-600 bg-gradient-to-br to-purple-600 rounded-xl shadow-lg shadow-indigo-500/30 flex items-center justify-center text-white font-bold shrink-0">
          N
        </div>
        {isSidebarOpen && <span className="font-extrabold text-xl tracking-tight text-foreground animate-in fade-in duration-500">NOMINAi</span>}
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewType)}
              className={`w-full flex items-center gap-4 p-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${isActive
                  ? 'scale-105 text-white font-semibold shadow-md'
                  : 'text-slate-500 hover:bg-indigo-100 hover:text-indigo-600 hover:scale-105'
                }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-primary opacity-90"></div>
              )}

              <div className={`p-1 relative z-10 transition-colors ${isActive ? 'text-white' : 'group-hover:text-primary'}`}>
                <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              {isSidebarOpen && <span className="whitespace-nowrap relative z-10">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-primary">
        <button
          onClick={onLogout}
          className="flex items-center gap-4 text-slate-400 hover:text-red-500 hover:bg-red-500/10 p-3 rounded-xl transition-all w-full group"
        >
          <LogOut size={22} className="group-hover:-translate-x-1 transition-transform" />
          {isSidebarOpen && <span className="font-medium">Cerrar Sesión</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
