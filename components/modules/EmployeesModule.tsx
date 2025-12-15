'use client';
import React, { useState, useRef } from 'react';
import { Plus, Trash2, Search, UploadCloud, FileText, Edit, X, ChevronsRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import type { Employee, RecurringItem } from '@/types';

// Sub-component to manage recurring items
const RecurringItemsManager = ({ items, setItems }: { items: RecurringItem[], setItems: React.Dispatch<React.SetStateAction<RecurringItem[]>> }) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState<'bonus' | 'deduction'>('bonus');

    const handleAddItem = () => {
        if (!name || !amount) return;
        const newItem: RecurringItem = {
            id: Math.random().toString(36).substr(2, 9),
            name,
            amount: parseFloat(amount),
            type,
        };
        setItems([...items, newItem]);
        setName('');
        setAmount('');
    };

    const handleRemoveItem = (id: string) => {
        setItems(items.filter(item => item.id !== id));
    };

    return (
        <div className="col-span-1 md:col-span-2 space-y-4 pt-4 mt-4 border-t border-[var(--card-border)]">
            <h4 className="font-bold text-slate-700">Conceptos Recurrentes</h4>
            <div className="space-y-2">
                {items.map(item => (
                    <div key={item.id} className="flex items-center justify-between bg-slate-100 p-2 rounded-lg">
                        <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.type === 'bonus' ? 'bg-emerald-100/60 text-emerald-700' : 'bg-red-100/60 text-red-700'}`}>
                                {item.type === 'bonus' ? 'BONO' : 'DEDUCCIÓN'}
                            </span>
                            <span className="text-sm font-medium text-slate-800">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-slate-600">${item.amount.toLocaleString()}</span>
                            <button onClick={() => handleRemoveItem(item.id)} className="p-1 text-slate-400 hover:text-red-500 rounded-full hover:bg-red-100">
                                <Trash2 size={14} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex items-end gap-2 p-3 bg-slate-100 rounded-xl border border-[var(--card-border)]">
                <Input name="name" label="Nombre Concepto" value={name} onChange={e => setName(e.target.value)} placeholder="Ej: Bono Transporte" className="!py-2" />
                <Input name="amount" label="Monto" type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="50.00" className="!py-2" />
                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Tipo</label>
                    <select name="type" value={type} onChange={e => setType(e.target.value as any)} className="h-[38px] px-3 bg-white border-[var(--card-border)] rounded-xl focus:ring-2 focus:ring-indigo-500/50 outline-none">
                        <option value="bonus">Bono</option>
                        <option value="deduction">Deducción</option>
                    </select>
                </div>
                <Button onClick={handleAddItem} className="!py-2 !px-4 h-[38px] self-end">
                    <Plus size={16} /> Añadir
                </Button>
            </div>
        </div>
    );
}


// Modal Component for Editing
const EditModal = ({ employee, onSave, onCancel }: { employee: Employee, onSave: (emp: Employee) => void, onCancel: () => void }) => {
    const [editedEmp, setEditedEmp] = useState<Employee>(employee);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setEditedEmp(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-300">
            <Card variant="solid" className="w-full max-w-2xl shadow-2xl shadow-slate-900/10">
                <div className="p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg text-indigo-900">Editar Empleado</h3>
                        <Button variant="ghost" size="icon" onClick={onCancel} className="!w-8 !h-8"><X size={20} /></Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        <Input name="firstName" label="Nombre" value={editedEmp.firstName} onChange={handleChange} />
                        <Input name="lastName" label="Apellido" value={editedEmp.lastName} onChange={handleChange} />
                        <Input name="position" label="Cargo" value={editedEmp.position} onChange={handleChange} />
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <Input name="baseSalary" label="Salario Base" type="number" value={editedEmp.baseSalary} onChange={handleChange} />
                            </div>
                            <div className="w-1/3 flex flex-col gap-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Moneda</label>
                                <select name="currency" className="px-4 py-2.5 bg-white border-[var(--card-border)] rounded-xl focus:ring-2 focus:ring-indigo-500/50 outline-none h-[42px]" value={editedEmp.currency} onChange={handleChange}>
                                    <option value="USD">USD ($)</option>
                                    <option value="Bs">Bs (VES)</option>
                                </select>
                            </div>
                        </div>
                        <RecurringItemsManager items={editedEmp.recurringItems || []} setItems={(newItems) => setEditedEmp(prev => ({ ...prev, recurringItems: newItems }))} />
                    </div>
                    <div className="flex justify-end gap-3 mt-8">
                        <Button variant="secondary" onClick={onCancel}>Cancelar</Button>
                        <Button onClick={() => onSave(editedEmp)}>Guardar Cambios</Button>
                    </div>
                </div>
            </Card>
        </div>
    );
};


const EmployeesModule = ({ employees, setEmployees }: EmployeesModuleProps) => {
    const [isAdding, setIsAdding] = useState(false);
    const [newEmp, setNewEmp] = useState<Partial<Employee>>({ currency: 'USD', recurringItems: [] });
    const [filters, setFilters] = useState({ name: '', position: '', id: '' });
    const [editingEmp, setEditingEmp] = useState<Employee | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleAdd = () => {
        const emp: Employee = {
            id: Math.random().toString(36).substr(2, 9),
            firstName: newEmp.firstName || '',
            lastName: newEmp.lastName || '',
            position: newEmp.position || '',
            baseSalary: Number(newEmp.baseSalary) || 0,
            currency: newEmp.currency as 'USD' | 'Bs',
            status: 'active',
            startDate: new Date().toISOString().split('T')[0],
            recurringItems: newEmp.recurringItems || []
        };
        setEmployees([...employees, emp]);
        setIsAdding(false);
        setNewEmp({ currency: 'USD', recurringItems: [] });
    };

    const handleUpdate = (updatedEmp: Employee) => {
        setEmployees(employees.map(emp => emp.id === updatedEmp.id ? updatedEmp : emp));
        setEditingEmp(null);
    };

    const handleDelete = (id: string) => {
        if (window.confirm('¿Está seguro que desea eliminar este empleado? Esta acción no se puede deshacer.')) {
            setEmployees(employees.filter(emp => emp.id !== id));
        }
    };

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            console.log(`Archivo seleccionado: ${file.name}. Tipo: ${file.type}`);
            alert("Función de carga en desarrollo. Archivo '" + file.name + "' listo para ser procesado.");
        }
    };

    const filteredEmployees = employees.filter(emp => {
        return (
            (`${emp.firstName} ${emp.lastName}`.toLowerCase().includes(filters.name.toLowerCase())) &&
            (emp.position.toLowerCase().includes(filters.position.toLowerCase())) &&
            (emp.id.toLowerCase().includes(filters.id.toLowerCase()))
        );
    });

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {editingEmp && <EditModal employee={editingEmp} onSave={handleUpdate} onCancel={() => setEditingEmp(null)} />}

            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Empleados</h1>
                    <p className="text-muted-foreground mt-1">Gestión de talento humano</p>
                </div>
                <Button onClick={() => setIsAdding(!isAdding)} className="shadow-indigo-500/20">
                    <Plus size={18} /> {isAdding ? 'Cancelar' : 'Nuevo Empleado'}
                </Button>
            </header>

            {employees.length === 0 && !isAdding && (
                <Card variant="solid" className="p-8 text-center border-2 border-dashed border-slate-300 animate-in fade-in duration-500">
                    <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium text-foreground">¿Empezando desde cero?</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Ahorra tiempo. Sube tu lista de empleados desde un archivo Excel o CSV y cárgala automáticamente.</p>
                    <Button className="mt-6" onClick={() => fileInputRef.current?.click()}>
                        <UploadCloud size={18} /> Subir Archivo
                    </Button>
                </Card>
            )}

            {isAdding && (
                <div className="animate-in slide-in-from-top-4">
                    <Card variant="solid" className="p-8">
                        <h3 className="font-bold text-lg mb-6 text-primary">Registrar Nuevo Talento</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                            <Input label="Nombre" placeholder="Juan" onChange={(e: any) => setNewEmp({ ...newEmp, firstName: e.target.value })} />
                            <Input label="Apellido" placeholder="Méndez" onChange={(e: any) => setNewEmp({ ...newEmp, lastName: e.target.value })} />
                            <Input label="Cargo" placeholder="Desarrollador" onChange={(e: any) => setNewEmp({ ...newEmp, position: e.target.value })} />
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <Input label="Salario Base" type="number" placeholder="0.00" onChange={(e: any) => setNewEmp({ ...newEmp, baseSalary: e.target.value })} />
                                </div>
                                <div className="w-1/3 flex flex-col gap-1.5">
                                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Moneda</label>
                                    <select
                                        className="h-[42px] px-4 py-2.5 bg-white border-[var(--card-border)] rounded-xl focus:ring-2 focus:ring-primary/50 outline-none text-foreground"
                                        value={newEmp.currency}
                                        onChange={(e) => setNewEmp({ ...newEmp, currency: e.target.value as any })}
                                    >
                                        <option value="USD" className="text-foreground bg-background">USD ($)</option>
                                        <option value="Bs" className="text-foreground bg-background">Bs (VES)</option>
                                    </select>
                                </div>
                            </div>
                            <RecurringItemsManager items={newEmp.recurringItems || []} setItems={(newItems) => setNewEmp(prev => ({ ...prev, recurringItems: newItems }))} />
                        </div>
                        <div className="flex justify-end gap-3 mt-8">
                            <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancelar</Button>
                            <Button onClick={handleAdd}>Guardar Empleado</Button>
                        </div>
                    </Card>
                </div>
            )}

            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" />

            <Card variant="solid" className="p-6">
                <div className="flex items-center mb-6 gap-4">
                    <Search size={20} className="text-muted-foreground" />
                    <h3 className="font-bold text-lg text-foreground">Filtrar Empleados</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input name="name" placeholder="Buscar por nombre..." value={filters.name} onChange={handleFilterChange} />
                    <Input name="position" placeholder="Buscar por cargo..." value={filters.position} onChange={handleFilterChange} />
                    <Input name="id" placeholder="Buscar por ID..." value={filters.id} onChange={handleFilterChange} />
                </div>
            </Card>

            <Card variant="solid" className="overflow-hidden shadow-xl shadow-black/5">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-primary/5 border-b border-[var(--card-border)]">
                            <th className="p-5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Empleado (ID)</th>
                            <th className="p-5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Conceptos Recurrentes</th>
                            <th className="p-5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Salario</th>
                            <th className="p-5 font-semibold text-muted-foreground text-xs uppercase tracking-wider text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        {filteredEmployees.map((emp) => (
                            <tr key={emp.id} className="hover:bg-slate-50 transition-colors">
                                <td className="p-5 align-top">
                                    <div className="font-bold text-foreground">{emp.firstName} {emp.lastName}</div>
                                    <div className="text-sm text-muted-foreground">{emp.position}</div>
                                    <div className="text-xs text-muted-foreground/50 font-medium font-mono mt-1">ID: {emp.id}</div>
                                </td>
                                <td className="p-5 align-top">
                                    <div className="flex flex-col gap-1">
                                        {(emp.recurringItems || []).map(item => (
                                            <div key={item.id} className="flex items-center gap-2">
                                                <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${item.type === 'bonus' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                                    {item.type === 'bonus' ? '+' : '-'}
                                                </span>
                                                <span className="text-sm text-muted-foreground">{item.name}: ${item.amount.toLocaleString()}</span>
                                            </div>
                                        ))}
                                        {(!emp.recurringItems || emp.recurringItems.length === 0) && (
                                            <span className="text-xs text-muted-foreground/50 italic">Ninguno</span>
                                        )}
                                    </div>
                                </td>
                                <td className="p-5 align-top">
                                    <div className="font-bold text-foreground">
                                        {emp.currency === 'USD' ? '$' : 'Bs '}{emp.baseSalary.toLocaleString()}
                                    </div>
                                    <div className="text-xs text-muted-foreground font-medium">{emp.status}</div>
                                </td>
                                <td className="p-5 align-top text-right">
                                    <div className="flex justify-end items-center gap-2">
                                        <Button variant="ghost" onClick={() => setEditingEmp(emp)} className="!p-2 h-auto text-muted-foreground hover:text-primary">
                                            <Edit size={16} />
                                        </Button>
                                        <Button variant="ghost" onClick={() => handleDelete(emp.id)} className="!p-2 h-auto text-muted-foreground hover:!text-red-500 hover:!bg-red-500/10">
                                            <Trash2 size={16} />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredEmployees.length === 0 && (
                    <div className="text-center p-12">
                        <FileText className="mx-auto h-12 w-12 text-muted-foreground/50" />
                        <h3 className="mt-4 text-lg font-medium text-foreground">No se encontraron empleados</h3>
                        <p className="mt-2 text-sm text-muted-foreground">Ajusta los filtros o añade un nuevo empleado para comenzar.</p>
                    </div>
                )}
            </Card>
        </div>
    );
};
export default EmployeesModule;
