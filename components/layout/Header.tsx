'use client';
import React from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import type { Company } from '@/types';
import { useTheme } from '@/components/theme-provider';

type HeaderProps = {
  isSidebarOpen: boolean;
  setSidebarOpen: (isOpen: boolean) => void;
  company: Company;
};

const Header = ({ isSidebarOpen, setSidebarOpen, company }: HeaderProps) => {
  const { theme, setTheme } = useTheme();

  return (
    <header
      className="h-20 flex items-center justify-between px-8 shrink-0 transition-all duration-300"
      style={{
        backgroundColor: 'rgba(var(--background), 0)', // Fully transparent to show aurora
        backdropFilter: 'blur(0px)', // No blur on header itself to keep it airy, or maybe slight
        borderBottom: '1px solid transparent' // Keep it clean
      }}
    >
      <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/10 p-2 rounded-xl">
        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-white/10 rounded-lg text-muted-foreground hover:text-foreground transition-colors">
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className="flex items-center gap-5">
        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl text-muted-foreground hover:text-foreground hover:scale-105 transition-all"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="text-right hidden sm:block">
          <p className="text-sm font-bold text-slate-700">Admin Usuario</p>
          <p className="text-xs font-medium text-slate-400 bg-white/50 px-2 py-0.5 rounded-full inline-block">{company.name}</p>
        </div>
        <div className="w-11 h-11  from-slate-200 to-slate-300 rounded-full border-2 border-white shadow-md cursor-pointer hover:scale-105 transition-transform">
          {/* Could be a profile picture */}
        </div>
      </div>
    </header>
  );
};

export default Header;
