'use client';
import { Search, Download } from 'lucide-react';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const ReportsModule = () => {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <header>
          <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Centro de Reportes</h1>
          <p className="text-muted-foreground mt-1">Genera y exporta reportes detallados.</p>
        </header>

        <Card variant="solid" className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end mb-6">
                <Input label="Tipo de Reporte" list="tipos" placeholder="Nómina General" />
                <datalist id="tipos">
                    <option value="Nómina General" />
                    <option value="Recibos Individuales" />
                    <option value="Resumen AR-I" />
                    <option value="Txt Banco (Pago Masivo)" />
                </datalist>
                
                <Input label="Desde" type="date" />
                <Input label="Hasta" type="date" />
                <Button variant="secondary" className="h-[42px]">
                    <Search size={18}/> Filtrar
                </Button>
            </div>

            <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase border-b">
                    <tr>
                        <th className="p-4">Reporte</th>
                        <th className="p-4">Periodo</th>
                        <th className="p-4">Formato</th>
                        <th className="p-4 text-right">Acción</th>
                    </tr>
                </thead>
                <tbody className="text-sm">
                    <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-bold text-slate-700">Nómina Quincenal (1ra Nov)</td>
                        <td className="p-4 text-slate-500">01/11/2023 - 15/11/2023</td>
                        <td className="p-4"><span className="bg-red-50 text-red-600 px-2 py-1 rounded text-xs font-bold border border-red-100">PDF</span></td>
                        <td className="p-4 text-right"><Button variant="ghost" className="h-8"><Download size={16}/></Button></td>
                    </tr>
                    <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-bold text-slate-700">Resumen Costos (USD/Bs)</td>
                        <td className="p-4 text-slate-500">Octubre 2023</td>
                        <td className="p-4"><span className="bg-green-50 text-green-600 px-2 py-1 rounded text-xs font-bold border border-green-100">EXCEL</span></td>
                        <td className="p-4 text-right"><Button variant="ghost" className="h-8"><Download size={16}/></Button></td>
                    </tr>
                    <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-bold text-slate-700">Archivo Banco Mercantil</td>
                        <td className="p-4 text-slate-500">15/11/2023</td>
                        <td className="p-4"><span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold border border-slate-200">TXT</span></td>
                        <td className="p-4 text-right"><Button variant="ghost" className="h-8"><Download size={16}/></Button></td>
                    </tr>
                </tbody>
            </table>
        </Card>
      </div>
    );
};
export default ReportsModule;
