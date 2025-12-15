'use client';
import React, { useState, useMemo } from 'react';
import { CheckCircle, AlertCircle, Download, Plus, ChevronsRight, X, UserCheck, Edit, Calendar, Clock, Award, Fingerprint } from 'lucide-react'; // Added Fingerprint
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import type { Employee, PayrollItem, SystemConfig } from '@/types';
import { calculatePayrollLogic } from '@/lib/utils';

// --- Wizard Component ---
const VariationWizard = ({ employees, onComplete, initialAdjustments }: { employees: Employee[], onComplete: (adj: any) => void, initialAdjustments: any }) => {
  const [adjustments, setAdjustments] = useState(initialAdjustments);
  const [wizardView, setWizardView] = useState<'main' | 'absences' | 'overtime' | 'bonus'>('main');
  const [selected, setSelected] = useState<string[]>([]);
  const [value, setValue] = useState('');

  const applyVariation = (type: 'absences' | 'overtime' | 'bonus') => {
    const newAdjustments = { ...adjustments };
    selected.forEach(empId => {
      const current = newAdjustments[empId] || {};
      switch (type) {
        case 'absences':
          current.workedDays = 30 - parseInt(value);
          break;
        case 'overtime':
          current.overtimeHours = (current.overtimeHours || 0) + parseInt(value);
          break;
        case 'bonus':
          current.bonuses = (current.bonuses || 0) + parseInt(value);
          break;
      }
      newAdjustments[empId] = current;
    });
    setAdjustments(newAdjustments);
    onComplete(newAdjustments);
    resetWizard();
  };

  const resetWizard = () => {
    setSelected([]);
    setValue('');
    setWizardView('main');
  }

  const renderSummary = (empId: string) => {
    const adj = adjustments[empId];
    if (!adj) return <span className="text-xs text-slate-400">Sin Novedades</span>;
    return (
      <div className="flex gap-2">
        {adj.workedDays && adj.workedDays < 30 && <span className="text-xs font-bold bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded">Ausencias</span>}
        {adj.overtimeHours > 0 && <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">H. Extra</span>}
        {adj.bonuses > 0 && <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded">Bonos</span>}
      </div>
    );
  }

  if (wizardView !== 'main') {
    const config = {
      absences: { title: "Registrar Ausencias", valueLabel: "Días de Ausencia", icon: Calendar },
      overtime: { title: "Añadir Horas Extras", valueLabel: "Cantidad de Horas", icon: Clock },
      bonus: { title: "Asignar Bono Manual", valueLabel: "Monto del Bono", icon: Award },
    };
    const currentConfig = config[wizardView];

    return (
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-300">
        <Card variant="solid" className="w-full max-w-2xl shadow-2xl">
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-indigo-900 flex items-center gap-2"><currentConfig.icon size={20} /> {currentConfig.title}</h3>
              <Button variant="ghost" size="icon" onClick={resetWizard} className="!w-8 !h-8"><X size={20} /></Button>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2 h-64 overflow-y-auto pr-2">
                <p className="font-bold text-sm text-slate-600">1. Seleccionar Empleados</p>
                {employees.map(emp => (
                  <div key={emp.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-50 cursor-pointer" onClick={() => setSelected(prev => prev.includes(emp.id) ? prev.filter(id => id !== emp.id) : [...prev, emp.id])}>
                    <input type="checkbox" readOnly checked={selected.includes(emp.id)} className="h-4 w-4 roundedborder-[var(--card-border)] text-indigo-600 focus:ring-indigo-500" />
                    <span className="font-medium text-slate-700">{emp.firstName} {emp.lastName}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <p className="font-bold text-sm text-slate-600">2. Ingresar Valor</p>
                <Input label={currentConfig.valueLabel} type="number" value={value} onChange={e => setValue(e.target.value)} placeholder="0" />
                <p className="text-xs text-slate-500">Este valor se aplicará a los {selected.length} empleados seleccionados.</p>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-8">
              <Button variant="secondary" onClick={resetWizard}>Cancelar</Button>
              <Button onClick={() => applyVariation(wizardView)} disabled={selected.length === 0 || !value}>Aplicar a {selected.length} Empleado(s)</Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-4">
      <Card variant="solid" className="p-6">
        <h3 className="font-bold text-lg mb-4 text-slate-800">Asistente de Novedades por Lotes</h3>
        <p className="text-sm text-slate-500 mb-6">Aplica variaciones (ausencias, horas extras, etc.) a múltiples empleados a la vez para agilizar el proceso.</p>
        <div className="flex gap-3 flex-wrap"> {/* Added flex-wrap */}
          <Button variant="secondary" onClick={() => setWizardView('absences')} className="hover:shadow-lg hover:shadow-indigo-500/90 cursor-pointer">
            <Calendar size={16} className="text-indigo-600" /> Registrar Ausencias
          </Button>
          <Button variant="secondary" onClick={() => setWizardView('overtime')} className="hover:shadow-lg hover:shadow-indigo-500/90 cursor-pointer">
            <Clock size={16} className="text-indigo-600" /> Añadir Horas Extras
          </Button>
          <Button variant="secondary" onClick={() => setWizardView('bonus')} className="hover:shadow-lg hover:shadow-indigo-500/90 cursor-pointer">
            <Award size={16} className="text-indigo-600" /> Asignar Bono
          </Button>
          <Button variant="secondary" disabled className="shadow-lg shadow-slate-200/30 cursor-not-allowed">
            <Fingerprint size={16} className="text-slate-400" /> Sincronizar  Biométrico
          </Button>
        </div>
      </Card>
      <Card variant="solid" className="p-6 flex-1">
        <h3 className="font-bold text-lg mb-4 text-slate-800">Resumen de Novedades del Período</h3>
        <div className="h-full overflow-y-auto pr-2">
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-slate-50/80 backdrop-blur-md border-b">
              <tr className="border-b">
                <th className="p-3 text-sm font-semibold text-slate-600">Empleado</th>
                <th className="p-3 text-sm font-semibold text-slate-600">Novedades Aplicadas</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.id} className="border-b border-[var(--card-border)] hover:bg-slate-50">
                  <td className="p-3 font-medium text-slate-800">{emp.firstName} {emp.lastName}</td>
                  <td className="p-3">{renderSummary(emp.id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

const PayrollModule = ({ employees, config, payrollHistory, setPayrollHistory }: PayrollModuleProps) => {
  const [calculating, setCalculating] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>(employees.map(e => e.id));
  const [adjustments, setAdjustments] = useState<Record<string, any>>({});
  const [preview, setPreview] = useState<PayrollItem[]>([]);

  const handleCalculate = () => {
    setCalculating(true);
    setTimeout(() => {
      const results = employees
        .filter(e => selectedEmployees.includes(e.id))
        .map(e => {
          const periodAdj = adjustments[e.id] || {};
          const manualAdj = {
            workedDays: periodAdj.workedDays || 30,
            bonuses: periodAdj.bonuses || 0,
            deductions: periodAdj.deductions || 0,
            overtimeHours: periodAdj.overtimeHours || 0
          };

          const recurringBonuses = (e.recurringItems || []).filter(i => i.type === 'bonus').reduce((sum, i) => sum + i.amount, 0);
          const recurringDeductions = (e.recurringItems || []).filter(i => i.type === 'deduction').reduce((sum, i) => sum + i.amount, 0);

          const finalAdj = {
            ...manualAdj,
            bonuses: Number(manualAdj.bonuses) + recurringBonuses,
            deductions: Number(manualAdj.deductions) + recurringDeductions,
          };

          const calc = calculatePayrollLogic(e, finalAdj, config);

          return {
            id: Math.random().toString(36), employeeId: e.id, periodStart: '2023-11-01', periodEnd: '2023-11-30',
            baseSalary: e.baseSalary, currency: e.currency, status: 'draft' as const,
            workedDays: finalAdj.workedDays,
            bonuses: finalAdj.bonuses,
            deductions: finalAdj.deductions,
            overtimeHours: finalAdj.overtimeHours,
            overtimeRate: 0,
            total: calc.total,
          };
        });
      setPreview(results);
      setStep(3);
      setCalculating(false);
    }, 800);
  };

  const confirmPayroll = () => {
    setPayrollHistory([...payrollHistory, ...preview.map(p => ({ ...p, status: 'paid' as const }))]);
    setStep(1);
    setAdjustments({});
    setPreview([]);
    alert("Nómina guardada exitosamente");
  };

  const employeesToProcess = useMemo(() => employees.filter(e => selectedEmployees.includes(e.id)), [employees, selectedEmployees]);

  // Reset adjustments when selection changes
  React.useEffect(() => {
    setAdjustments({});
  }, [selectedEmployees]);


  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-full flex flex-col">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Calcular Nómina</h1>
        <div className="flex items-center gap-2 mt-2">
          <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-lg border border-primary/20">Noviembre 2023</span>
          <span className="px-3 py-1 bg-muted/20 text-muted-foreground text-sm font-bold rounded-lg border border-muted/30">Tasa: {config.exchangeRate} Bs</span>
        </div>
      </header>

      {step === 1 && (
        <Card variant="solid" className="p-8">
          <h3 className="font-bold text-lg mb-6 text-foreground">Paso 1: Seleccionar Empleados ({selectedEmployees.length} / {employees.length})</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
            {employees.map(emp => (
              <div key={emp.id}
                className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-all ${selectedEmployees.includes(emp.id) ? 'bg-indigo-50 border-indigo-200 shadow-sm' : 'bg-transparent border-[var(--card-border)] hover:bg-slate-50 hover:border-slate-300'}`}
                onClick={() => setSelectedEmployees(prev => prev.includes(emp.id) ? prev.filter(id => id !== emp.id) : [...prev, emp.id])}
              >
                <div className="relative flex items-center">
                  <input type="checkbox" readOnly checked={selectedEmployees.includes(emp.id)} className="peer h-5 w-5 cursor-pointer appearance-none rounded-md borderborder-[var(--card-border)] checked:bg-primary checked:border-primary transition-all" />
                  <CheckCircle className="absolute pointer-events-none opacity-0 peer-checked:opacity-100 text-white w-3.5 h-3.5 left-[3px]" />
                </div>
                <div className="cursor-pointer w-full">
                  <div className="font-bold text-foreground">{emp.firstName} {emp.lastName}</div>
                  <div className="text-xs font-medium text-muted-foreground bg-slate-100 px-2 py-0.5 rounded-md inline-block mt-1">
                    {emp.currency === 'USD' ? '$' : 'Bs '}{emp.baseSalary} / mes
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-end">
            <Button onClick={() => setStep(2)} disabled={selectedEmployees.length === 0} className="w-full md:w-auto">Siguiente: Registrar Novedades</Button>
          </div>
        </Card>
      )}

      {step === 2 && (
        <div className="flex-1 flex flex-col gap-4">
          <VariationWizard employees={employeesToProcess} initialAdjustments={adjustments} onComplete={setAdjustments} />
          <div className="mt-auto pt-8 pb-4 flex justify-between">
            <Button variant="secondary" onClick={() => setStep(1)}>Atrás</Button>
            <Button onClick={handleCalculate} disabled={calculating} className="min-w-[180px]">
              {calculating ? 'Procesando...' : 'Previsualizar Recibos'}
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex-1 flex flex-col">
          <div className="flex justify-between items-end mb-6">
            <h3 className="font-bold text-xl text-foreground">Paso 3: Vista Previa y Confirmación</h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2 mb-8 overflow-y-auto pr-2">
            {preview.map((item) => {
              const emp = employees.find(e => e.id === item.employeeId);
              const symbol = item.currency === 'USD' ? '$' : 'Bs ';
              return (
                <div key={item.id} className="bg-white border border-[var(--card-border)] p-0 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                  <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <p className="text-[10px] text-primary font-bold uppercase tracking-wider bg-primary/10 inline-block px-2 py-0.5 rounded mb-2">Borrador</p>
                        <h4 className="font-bold text-lg text-foreground">{emp?.firstName} {emp?.lastName}</h4>
                        <p className="text-xs font-medium text-muted-foreground">{emp?.position}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-extrabold text-2xl text-foreground">{symbol}{item.total.toLocaleString()}</p>
                        <p className="text-[10px] font-bold text-muted-foreground/70 uppercase">Neto</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm mt-4">
                      <div className="flex justify-between text-muted-foreground">
                        <span>Sueldo Base</span>
                        <span className="font-medium">{symbol}{item.baseSalary.toLocaleString()}</span>
                      </div>
                      {item.bonuses > 0 && (<div className="flex justify-between text-emerald-500"><span className="flex items-center gap-1"><Plus size={12} /> Bonos Totales</span><span className="font-bold">+{symbol}{item.bonuses.toLocaleString()}</span></div>)}
                      {item.deductions > 0 && (<div className="flex justify-between text-rose-500"><span className="flex items-center gap-1"> Deducciones Totales</span><span className="font-bold">-{symbol}{item.deductions.toLocaleString()}</span></div>)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-auto flex flex-col md:flex-row justify-between pt-6 border-t border-[var(--card-border)] gap-4">
            <Button variant="secondary" onClick={() => setStep(2)}>Editar Novedades</Button>
            <div className="flex gap-3 w-full md:w-auto">
              <Button variant="secondary" onClick={() => window.print()} className="flex-1 md:flex-none"><Download size={18} /> PDF</Button>
              <Button onClick={confirmPayroll} className="flex-1 md:flex-none shadow-emerald-500/20 bg-emerald-600 hover:bg-emerald-700 text-white"><CheckCircle size={18} /> Aprobar y Pagar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default PayrollModule;