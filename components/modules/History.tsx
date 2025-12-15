'use client';
import React from 'react';
import Card from '@/components/ui/Card';
import type { Employee, PayrollItem } from '@/types';

type HistoryProps = {
  payrollHistory: PayrollItem[];
  employees: Employee[];
};

const HistoryModule = ({ payrollHistory, employees }: HistoryProps) => {
  return (
    <div className="space-y-6 animate-in fade-in">
      <header><h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Historial de Pagos</h1></header>
      <Card variant="solid" className="overflow-hidden shadow-lg shadow-black/5">
        <table className="w-full text-left">
          <thead className="bg-primary/5 text-muted-foreground text-xs font-bold uppercase tracking-wider border-b border-slate-100">
            <tr>
              <th className="p-5">Periodo</th>
              <th className="p-5">Empleado</th>
              <th className="p-5">Total</th>
              <th className="p-5">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {payrollHistory.map(h => {
              const emp = employees.find(e => e.id === h.employeeId);
              const symbol = h.currency === 'USD' ? '$' : 'Bs ';
              return (
                <tr key={h.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-5 font-medium text-muted-foreground">{h.periodStart}</td>
                  <td className="p-5 font-bold text-foreground">{emp?.firstName} {emp?.lastName}</td>
                  <td className="p-5 font-medium text-foreground">{symbol}{h.total.toLocaleString()}</td>
                  <td className="p-5"><span className="bg-emerald-500/10 text-emerald-500 text-xs px-3 py-1 rounded-full font-bold uppercase border border-emerald-500/20">Pagado</span></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
export default HistoryModule;
