'use client';
import React from 'react';
import { Globe, ShieldCheck, AlertCircle, CheckCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import type { SystemConfig } from '@/types';

type SettingsModuleProps = {
  config: SystemConfig;
  setConfig: React.Dispatch<React.SetStateAction<SystemConfig>>;
};

const SettingsModule = ({ config, setConfig }: SettingsModuleProps) => {
  // Módulo de Gestión del Cálculo
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Configuración Global</h1>
        <p className="text-muted-foreground mt-1">Ajusta las variables de cálculo legal y divisas.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card variant="solid" className="p-8">
          <h3 className="font-bold text-lg mb-6 text-primary flex items-center gap-2">
            <Globe size={20} /> Tasa de Cambio
          </h3>
          <div className="space-y-4">
            <Input
              label="Tasa BCV (Bs/USD)"
              type="number"
              value={config.exchangeRate}
              onChange={(e: any) => setConfig({ ...config, exchangeRate: Number(e.target.value) })}
            />
            <p className="text-xs text-muted-foreground/70">Esta tasa se usará para referencias en reportes combinados.</p>
          </div>
        </Card>

        <Card variant="solid" className="p-8">
          <h3 className="font-bold text-lg mb-6 text-primary flex items-center gap-2">
            <ShieldCheck size={20} /> Variables de Ley (LOTTT)
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Factor Hora Extra (Default: 1.5)"
              type="number"
              step="0.1"
              value={config.overtimeMultiplier}
              onChange={(e: any) => setConfig({ ...config, overtimeMultiplier: Number(e.target.value) })}
            />
            <Input
              label="Factor Bono Nocturno"
              type="number"
              step="0.1"
              value={config.nightShiftMultiplier}
              onChange={(e: any) => setConfig({ ...config, nightShiftMultiplier: Number(e.target.value) })}
            />
            <Input
              label="% Retención IVSS"
              type="number"
              step="0.01"
              value={config.ivssDeduction}
              onChange={(e: any) => setConfig({ ...config, ivssDeduction: Number(e.target.value) })}
            />
            <Input
              label="% Retención FAOV"
              type="number"
              step="0.01"
              value={config.faovDeduction}
              onChange={(e: any) => setConfig({ ...config, faovDeduction: Number(e.target.value) })}
            />
          </div>
          <div className="mt-4 bg-yellow-500/10 p-3 rounded-lg border border-yellow-500/20 text-yellow-600 dark:text-yellow-500 text-xs">
            <AlertCircle size={14} className="inline mr-1" />
            Editar estos valores afectará todos los cálculos futuros de nómina.
          </div>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={() => alert("Configuración guardada correctamente.")}>
          <CheckCircle size={18} /> Guardar Cambios
        </Button>
      </div>
    </div>
  );
};
export default SettingsModule;
