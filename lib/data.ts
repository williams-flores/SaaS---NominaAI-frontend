import type { Company, SystemConfig, Employee, PayrollItem } from '@/types';

// --- ESTADO INICIAL ---

export const initialCompany: Company = {
  name: "Tech Solutions C.A.",
  rif: "J-12345678-9",
  frequency: "monthly"
};

export const initialConfig: SystemConfig = {
  exchangeRate: 35.50, // Ejemplo Tasa BCV
  overtimeMultiplier: 1.5, // Estándar LOTTT (Hora extra diurna)
  nightShiftMultiplier: 1.3,
  holidayMultiplier: 1.5,
  ivssDeduction: 0.04, // 4% IVSS empleado
  faovDeduction: 0.01 // 1% FAOV empleado
};

export const initialEmployees: Employee[] = [
  { 
    id: '1', 
    firstName: 'Ana', 
    lastName: 'Pérez', 
    position: 'Desarrolladora Senior', 
    baseSalary: 2500, 
    currency: 'USD', 
    status: 'active', 
    startDate: '2023-01-15',
    recurringItems: [
      { id: 'r1', type: 'bonus', name: 'Bono Conectividad', amount: 50 }
    ]
  },
  { 
    id: '2', 
    firstName: 'Carlos', 
    lastName: 'Ruiz', 
    position: 'Contador', 
    baseSalary: 1200, 
    currency: 'USD', 
    status: 'active', 
    startDate: '2023-03-10',
    recurringItems: [
      { id: 'r2', type: 'deduction', name: 'Caja de Ahorro', amount: 100 }
    ]
  },
  { id: '3', firstName: 'Elena', lastName: 'Gómez', position: 'Asistente RRHH', baseSalary: 8000, currency: 'Bs', status: 'active', startDate: '2023-06-01' },
];

export const initialHistory: PayrollItem[] = [
  { id: 'h1', employeeId: '1', periodStart: '2023-10-01', periodEnd: '2023-10-31', baseSalary: 2500, workedDays: 30, bonuses: 0, deductions: 0, overtimeHours: 0, overtimeRate: 0, total: 2500, currency: 'USD', status: 'paid' },
  { id: 'h2', employeeId: '2', periodStart: '2023-10-01', periodEnd: '2023-10-31', baseSalary: 1200, workedDays: 30, bonuses: 100, deductions: 0, overtimeHours: 0, overtimeRate: 0, total: 1300, currency: 'USD', status: 'paid' },
];
