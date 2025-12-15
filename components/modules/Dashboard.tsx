'use client';
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Users, DollarSign, Globe, UploadCloud, TrendingUp, Calendar, ArrowUpRight, Calculator, AlertCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import type { Employee, PayrollItem, SystemConfig, Company } from '@/types';
import type { ViewType } from '@/app/page';

type DashboardProps = {
  employees: Employee[];
  payrollHistory: PayrollItem[];
  company: Company;
  config: SystemConfig;
  setView: (view: ViewType) => void;
};

const Dashboard = ({ employees, payrollHistory, company, config, setView }: DashboardProps) => {
  const totalPayroll = payrollHistory.reduce((acc, curr) => acc + curr.total, 0);
  const activeEmployees = employees.filter(e => e.status === 'active').length;

  // Example data - in real app would come from history
  const chartData = [
    { name: 'Ago', total: 2500, prev: 2000 },
    { name: 'Sep', total: 3800, prev: 2800 },
    { name: 'Oct', total: 3200, prev: 3500 },
    { name: 'Nov', total: totalPayroll || 4100, prev: 3000 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">

      {/* HEADER SECTION */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mb-2 drop-shadow-sm">
            Panel Principal
          </h1>
          <p className="text-muted-foreground font-medium text-lg">
            Resumen financiero de <span className="text-foreground font-semibold">{company.name}</span>
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setView('reports')} className="hidden md:flex">
            <Calendar size={18} /> Ver Reportes
          </Button>
          <Button onClick={() => setView('payroll')}>
            <DollarSign size={18} /> Nueva Nómina
          </Button>
        </div>
      </header>

      {employees.length === 0 && (
        <Card variant="solid" className="p-10 text-center border-2 border-dashed border-slate-300">
          <div className="bg-indigo-100 dark:bg-indigo-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <UploadCloud className="h-10 w-10 text-primary" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-2">¡Comencemos, {company.name}!</h3>
          <p className="text-muted-foreground max-w-lg mx-auto text-base">
            Aún no haz registrado empleados. Puedes cargarlos masivamente o agregarlos uno a uno para comenzar a procesar tu nómina.
          </p>
          <Button className="mt-8 px-8 py-3 h-auto text-lg" onClick={() => setView('employees')}>
            Importar Empleados Ahora
          </Button>
        </Card>
      )}

      {/* STAT CARDS SECTION */}
      <div className="grid grid-cols-1 gap-6">
        {/* Top Card: Costos Nómina Total */}
        <Card className="p-8 relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="flex flex-col md:flex-row justify-between items-start relative z-10">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-1.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold tracking-widest uppercase shadow-sm">
                Costos Nómina Total
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline gap-3">
                  <h2 className="text-6xl font-black text-white tracking-tight drop-shadow-lg">${totalPayroll.toLocaleString()}</h2>
                  <span className="text-slate-300 font-medium text-lg">USD Ref</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-medium text-xl tracking-wide">
                    Bs. {(totalPayroll * config.exchangeRate).toLocaleString()}
                  </span>
                  <span className="text-[10px] bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded border border-slate-600 font-bold">VED</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-6 mt-6 md:mt-0">
              <div className="flex items-center bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-xl border border-emerald-500/20 font-bold shadow-lg shadow-emerald-900/20 backdrop-blur-md">
                <TrendingUp size={18} className="mr-2" /> +2.4%
              </div>
              {/* Decorative */}
              <div className="hidden md:block opacity-20 text-indigo-400">
                <DollarSign size={80} strokeWidth={1} />
              </div>
            </div>
          </div>
        </Card>

        {/* Bottom Row: Split Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Por Pagar Card */}
          <Card className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative group overflow-hidden">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-2 text-orange-500 font-bold text-sm tracking-wider uppercase">
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" /> POR PAGAR
              </div>
            </div>

            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-end">
                <span className="text-white font-bold text-lg">IVSS y FAOV</span>
                <span className="text-orange-500 font-bold bg-orange-500/10 px-3 py-1 rounded-lg border border-orange-500/20">3 Días</span>
              </div>
              <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-[70%] rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]"></div>
              </div>
            </div>
          </Card>

          {/* Activos Card */}
          <Card className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative group overflow-hidden">
            <div className="flex flex-col h-full justify-between relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-slate-300 text-xs font-bold uppercase tracking-wider mb-2">ACTIVOS</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black text-white">{activeEmployees}</span>
                    <span className="text-emerald-400 font-medium">Empleados</span>
                  </div>
                </div>
                <Users size={24} className="text-slate-500" />
              </div>
              {/* Avatar Stack */}
              <div className="flex items-center -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border-2 border-slate-800 flex items-center justify-center text-xs text-white font-bold shadow-lg">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-slate-800 flex items-center justify-center text-xs text-slate-300 font-bold">
                  +46
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* MAIN CHART SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card variant="solid" className="p-8 lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-foreground">Tendencia de Costos</h3>
              <p className="text-sm text-muted-foreground">Proyección últimos 6 meses</p>
            </div>
          </div>
          <div className="h-[300px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" opacity={0.1} />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card-bg)',
                    borderRadius: '12px',
                    border: '1px solid var(--card-border)',
                    color: 'var(--foreground)',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                  }}
                  itemStyle={{ color: '#818cf8', fontWeight: 'bold' }}
                  formatter={(value: number) => [`$${value}`, 'Total']}
                />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#818cf8"
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorTotal)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* SIDE WIDGETS */}
        <div className="space-y-6">
          {/* Quick Actions / Notifications could go here */}
          <Card className="p-6 h-full bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-none shadow-2xl shadow-indigo-500/20 relative overflow-hidden">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10 mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Asistente IA Activo
                </div>
                <h3 className="text-2xl font-bold mb-2">¿Necesitas ayuda?</h3>
                <p className="text-indigo-100 text-sm leading-relaxed mb-6">
                  Pregúntame sobre los costos de nómina de este mes o pídeme generar un reporte rápido.
                </p>
              </div>
              <Button className="w-full bg-white text-indigo-600 hover:bg-indigo-50 shadow-none border-none" onClick={() => setView('ai')}>
                Hablar con la IA
              </Button>
            </div>

            {/* Decorators */}
            <div className="absolute top-[-20%] right-[-20%] w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-32 h-32 bg-purple-500/30 rounded-full blur-2xl"></div>
          </Card>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
