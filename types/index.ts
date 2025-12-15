// --- TIPOS DE DATOS ---

export type RecurringItem = {
  id: string;
  type: 'bonus' | 'deduction';
  name: string;
  amount: number;
};

export type Employee = {
  id: string;
  firstName: string;
  lastName:string;
  position: string;
  baseSalary: number;
  currency: 'USD' | 'Bs'; // Multimoneda
  status: 'active' | 'inactive';
  startDate: string;
  recurringItems?: RecurringItem[];
};

export type Company = {
  name: string;
  rif: string;
  frequency: 'weekly' | 'biweekly' | 'monthly';
  logo?: string;
};

// Configuración Global de Cálculos (Leyes y Tasas)
export type SystemConfig = {
  exchangeRate: number; // Tasa BCV
  overtimeMultiplier: number; // Ej: 1.5 o variable
  nightShiftMultiplier: number;
  holidayMultiplier: number;
  ivssDeduction: number; // Porcentaje
  faovDeduction: number; // Porcentaje
};

export type PayrollItem = {
  id: string;
  employeeId: string;
  periodStart: string;
  periodEnd: string;
  baseSalary: number;
  workedDays: number;
  bonuses: number;
  deductions: number;
  overtimeHours: number;
  overtimeRate: number;
  total: number;
  currency: 'USD' | 'Bs';
  status: 'draft' | 'paid';
};
