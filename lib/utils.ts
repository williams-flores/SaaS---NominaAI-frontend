import type { Employee, SystemConfig } from '@/types';

// --- LÓGICA DE NÓMINA DINÁMICA ---
export const calculatePayrollLogic = (emp: Employee, adjustments: any, config: SystemConfig) => {
  // Conversión de base si es necesario (asumimos lógica simple para visualización)
  // En una app real, convertiríamos todo a una moneda base o mantendríamos la moneda del empleado
  
  const dailyRate = emp.baseSalary / 30;
  const salaryProportional = dailyRate * adjustments.workedDays;
  
  // Cálculo dinámico usando la configuración global
  const hourlyRate = dailyRate / 8;
  const overtimePay = hourlyRate * config.overtimeMultiplier * adjustments.overtimeHours;
  
  // Deducciones automáticas (simuladas)
  // Si el salario es en BS, aplicamos deducciones de ley. Si es USD, depende de la política (aquí simplificado)
  let autoDeductions = 0;
  if (emp.currency === 'Bs') {
      const ivss = emp.baseSalary * config.ivssDeduction;
      const faov = emp.baseSalary * config.faovDeduction;
      autoDeductions = ivss + faov;
  }

  const totalDeductions = Number(adjustments.deductions) + autoDeductions;
  
  return {
    base: emp.baseSalary,
    proportional: salaryProportional,
    overtime: overtimePay,
    autoDeductions: autoDeductions,
    total: salaryProportional + overtimePay + Number(adjustments.bonuses) - totalDeductions
  };
};
