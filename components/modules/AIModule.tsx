'use client';
import React, { useState } from 'react';
import { Bot, Search, TrendingUp, AlertCircle, Star } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import type { Employee, SystemConfig } from '@/types';

type AIModuleProps = {
  employees: Employee[];
  config: SystemConfig;
};

const AIModule = ({ employees, config }: AIModuleProps) => {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = () => {
    if (!query) return;
    setLoading(true);
    setTimeout(() => {
      const lowerQ = query.toLowerCase();
      let answer = "No estoy seguro de entender. Intenta preguntar sobre costos de nómina o empleados.";
      const totalBase = employees.reduce((acc, curr) => {
        // Conversión simple a USD para totalizar si es BS
        let amount = curr.baseSalary;
        if (curr.currency === 'Bs') amount = amount / config.exchangeRate;
        return acc + amount;
      }, 0);

      if (lowerQ.includes("cuánto") && lowerQ.includes("nómina")) {
        answer = `El costo base estimado de la nómina es de $${totalBase.toLocaleString()} (equivalente) para ${employees.length} empleados.`;
      } else if (lowerQ.includes("bono") && lowerQ.includes("100")) {
        const costWithBonus = totalBase + (employees.length * 100);
        answer = `Si das un bono de $100 a todos, el costo total será aprox $${costWithBonus.toLocaleString()}.`;
      } else if (lowerQ.includes("presupuesto") || lowerQ.includes("flujo")) {
        answer = "Basado en tus últimos 3 meses, necesitas reservar $4,200 para la nómina de diciembre (incluyendo aguinaldos estimados).";
      } else if (lowerQ.includes("irregular") || lowerQ.includes("alerta")) {
        answer = "He detectado que el empleado Carlos Ruiz tiene 15 horas extras este mes, lo cual es un 40% más de su promedio habitual. ¿Deseas revisarlo?";
      }

      setResponse(answer);
      setLoading(false);
    }, 1000);
  };

  const suggestions = [
    { icon: TrendingUp, text: "¿Cuál es la proyección de costos para Diciembre?", query: "¿Cuál es la proyección de costos para Diciembre (flujo de caja)?" },
    { icon: AlertCircle, text: "Detectar pagos irregulares este mes", query: "¿Hay pagos irregulares o alertas en la nómina actual?" },
    { icon: Star, text: "Simular bono de $100 a todos", query: "Si doy un bono de $100 a todos..." },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 mt-8">
      <div className="text-center mb-10">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-20 h-20 rounded-3xl shadow-xl shadow-indigo-500/30 flex items-center justify-center mx-auto mb-6 transform rotate-3 hover:rotate-6 transition-transform">
          <Bot className="text-white" size={40} />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Asistente NOMINAi</h1>
        <p className="text-muted-foreground mt-2 text-lg">Inteligencia Artificial para Auditoría y Planificación.</p>
      </div>

      <div className="relative group z-10">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
        <Card variant="solid" className="p-2 flex items-center gap-2 relative">
          <input
            className="flex-1 p-4 outline-none text-lg bg-transparent placeholder:text-muted-foreground/60 text-foreground"
            placeholder="Ej: Analiza mis costos de horas extra..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          />
          <Button onClick={handleAsk} disabled={loading} className="rounded-xl h-12 w-12 !p-0 flex items-center justify-center">
            {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Search size={24} />}
          </Button>
        </Card>
      </div>

      <div className="space-y-6">
        {response && (
          <div className="flex gap-4 items-start animate-in slide-in-from-bottom-4 fade-in duration-500">
            <div className="bg-primary p-3 rounded-2xl rounded-tr-none text-primary-foreground mt-1 shadow-lg shadow-indigo-500/20">
              <Bot size={20} />
            </div>
            <div className="bg-slate-100 p-6 rounded-3xl rounded-tl-none flex-1">
              <p className="text-foreground text-lg leading-relaxed">{response}</p>
            </div>
          </div>
        )}

        {!response && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => { setQuery(s.query); handleAsk(); }}
                className="text-left p-5 text-muted-foreground bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-primary/50 hover:shadow-lg rounded-2xl transition-all group flex flex-col justify-between h-32"
              >
                <div className="bg-primary/10 w-10 h-10 rounded-lg flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <s.icon size={20} />
                </div>
                <span className="font-bold text-sm leading-tight text-foreground">{s.text}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIModule;
