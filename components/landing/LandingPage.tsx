'use client';
import React, { useState } from 'react';
import {
  ArrowRight, Globe, ShieldCheck, Zap, Bot, FileBarChart, Users, MessageSquare, Mail, HelpCircle, Star, TrendingUp, FileText, CheckCircle
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

const LandingPage = ({ onLogin }: { onLogin: () => void }) => {
  const [currentView, setCurrentView] = useState<'home' | 'features' | 'pricing' | 'support'>('home');
  const [isLoginFlow, setIsLoginFlow] = useState(true);

  const NavLink = ({ view, label }: { view: any, label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`text-sm font-medium transition-all hover:text-indigo-600 ${currentView === view ? 'text-indigo-600 font-bold' : 'text-[var(--muted)]'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans relative overflow-x-hidden flex flex-col">
      {/* Background Blobs */}
      <div className="fixed inset-0 z-0 opacity-60 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-300/40 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-300/40 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navbar con Sombra Mejorada */}
      <nav className="sticky top-0 z-50 px-8 py-4 bg-[var(--card-bg)] backdrop-blur-md shadow-lg shadow-indigo-500/5 border-b border-muted">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg flex items-center justify-center text-white font-bold">N</div>
            <span className="font-extrabold text-2xl tracking-tight text-[var(--foreground)]">NOMINAi</span>
          </div>

          <div className="hidden md:flex gap-8">
            <NavLink view="features" label="Características" />
            <NavLink view="pricing" label="Precios" />
            <NavLink view="support" label="Soporte" />
          </div>

          <Button variant="secondary" onClick={() => setCurrentView('home')} className="hidden md:flex">
            Acceso Clientes
          </Button>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col">

        {/* VIEW: HOME (HERO) */}
        {currentView === 'home' && (
          <div className="flex-1 flex flex-col md:flex-row items-center justify-center max-w-7xl mx-auto px-6 py-12 gap-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Left Content */}
            <div className="flex-1 space-y-8 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--sidebar-border)] border border-muted rounded-full text-indigo-700 text-sm font-bold backdrop-blur-md shadow-sm">
                <Zap size={16} fill="currentColor" />
                <span>Nueva Tecnología 2.0 adaptada a Venezuela</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-extrabold text-[var(--foreground)] leading-[1.1]">
                La nómina inteligente que <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Venezuela esperaba.</span>
              </h1>

              <p className="text-lg text-[var(--muted)] max-w-xl mx-auto md:mx-0 leading-relaxed">
                Olvídate de Excel. Gestiona sueldos en <strong>Bolívares y Dólares</strong>, calcula deducciones de ley (IVSS, FAOV) automáticamente y genera recibos al instante con Inteligencia Artificial.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                    <ShieldCheck size={18} className="text-emerald-500" />
                    Adaptado a la LOTTT
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                    <Globe size={18} className="text-indigo-500" />
                    Multimoneda (USD/Bs)
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content (Auth Card) */}
            <div className="flex-1 w-full max-w-md">
              <Card className="p-8 relative overflow-hidden group border-muted shadow-2xl shadow-indigo-500/20">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>

                <div className="mb-6 text-center">
                  <h2 className="text-2xl font-bold text-[var(--foreground)]">{isLoginFlow ? 'Bienvenido de nuevo' : 'Crea tu cuenta'}</h2>
                  <p className="text-[var(--muted)] text-sm mt-1">{isLoginFlow ? 'Accede a tu panel de control' : 'Prueba 14 días gratis sin tarjeta'}</p>
                </div>

                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                  {!isLoginFlow && (
                    <Input label="Nombre de la Empresa" placeholder="Ej: Inversiones Caracas C.A." />
                  )}
                  <Input label="Correo Electrónico" type="email" placeholder="admin@empresa.com" />
                  <Input label="Contraseña" type="password" placeholder="••••••••" />

                  <Button className="w-full shadow-xl shadow-indigo-500/20" onClick={onLogin}>
                    {isLoginFlow ? 'Iniciar Sesión' : 'Comenzar Prueba Gratis'} <ArrowRight size={18} />
                  </Button>
                </form>

                <div className="mt-6 text-center text-sm">
                  <span className="text-[var(--muted)]">{isLoginFlow ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}</span>
                  <button
                    onClick={() => setIsLoginFlow(!isLoginFlow)}
                    className="ml-2 font-bold text-indigo-600 hover:text-indigo-700 hover:underline"
                  >
                    {isLoginFlow ? 'Regístrate' : 'Ingresa aquí'}
                  </button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* VIEW: FEATURES */}
        {currentView === 'features' && (
          <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-[var(--foreground)] mb-4">Todo lo que necesitas para tu nómina</h2>
              <p className="text-[var(--muted)] max-w-2xl mx-auto">NOMINAi combina la potencia de la nube con la inteligencia artificial para simplificar la gestión de RRHH en Venezuela.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Globe, title: "Multimoneda Real", desc: "Maneja salarios mixtos. Paga una parte en USD y otra en Bs. El sistema calcula automáticamente las tasas basándose en tu configuración." },
                { icon: Bot, title: "Asistente IA", desc: "Pregúntale a tu data. ¿Cuánto gasté en bonos el mes pasado? ¿Cuál es la proyección para diciembre? Respuestas al instante." },
                { icon: FileBarChart, title: "Reportes Legales", desc: "Genera archivos TXT para bancos nacionales, reportes para el IVSS y FAOV, y recibos de pago listos para firmar." },
                { icon: ShieldCheck, title: "Cumplimiento LOTTT", desc: "Cálculos de horas extras, bonos nocturnos, y prestaciones sociales ajustados a la normativa venezolana vigente." },
                { icon: Zap, title: "Cálculo en 1 Clic", desc: "Procesa la nómina de 100 empleados en segundos. Automatiza deducciones y asignaciones recurrentes." },
                { icon: Users, title: "Portal de Empleado", desc: "Tus empleados reciben sus recibos automáticamente por correo. Transparencia total." }
              ].map((feat, idx) => (
                <Card key={idx} className="p-8 hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
                    <feat.icon size={24} />
                  </div>
                  <h3 className="font-bold text-xl text-[var(--foreground)] mb-3">{feat.title}</h3>
                  <p className="text-[var(--muted)] leading-relaxed">{feat.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: PRICING */}
        {currentView === 'pricing' && (
          <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-[var(--foreground)] mb-4">Planes flexibles para cada etapa</h2>
              <p className="text-[var(--muted)]">Sin contratos forzosos. Cancela cuando quieras.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-center">
              {/* Plan Básico */}
              <Card className="p-8 border-slate-200">
                <h3 className="font-bold text-xl text-[var(--foreground)]">Emprendedor</h3>
                <div className="my-4"><span className="text-4xl font-extrabold">$15</span><span className="text-[var(--muted)]">/mes</span></div>
                <p className="text-[var(--muted)] text-sm mb-6">Para pequeños negocios que inician.</p>
                <ul className="space-y-3 mb-8">
                  {['Hasta 5 empleados', 'Cálculo de nómina básico', 'Recibos PDF', 'Soporte por correo'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[var(--muted)]"><CheckCircle size={16} className="text-emerald-500" /> {item}</li>
                  ))}
                </ul>
                <Button variant="secondary" className="w-full">Elegir Plan</Button>
              </Card>

              {/* Plan Pro */}
              <Card className="p-8 border-indigo-200 shadow-2xl shadow-indigo-500/20 relative scale-105 z-10 bg-[var(--card-bg)]">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                <div className="absolute top-4 right-4 bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded-full">POPULAR</div>
                <h3 className="font-bold text-xl text-[var(--foreground)]">Pyme</h3>
                <div className="my-4"><span className="text-4xl font-extrabold text-indigo-600">$45</span><span className="text-[var(--muted)]">/mes</span></div>
                <p className="text-[var(--muted)] text-sm mb-6">Automatización completa para crecer.</p>
                <ul className="space-y-3 mb-8">
                  {['Hasta 20 empleados', 'Multimoneda (USD/Bs)', 'Reportes Bancarios TXT', 'Asistente IA Básico', 'Soporte Prioritario'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[var(--muted)]"><CheckCircle size={16} className="text-indigo-500" /> {item}</li>
                  ))}
                </ul>
                <Button className="w-full shadow-lg shadow-indigo-500/20">Comenzar Prueba</Button>
              </Card>

              {/* Plan Enterprise */}
              <Card className="p-8 border-slate-200">
                <h3 className="font-bold text-xl text-[var(--foreground)]">Corporativo</h3>
                <div className="my-4"><span className="text-4xl font-extrabold">$99</span><span className="text-[var(--muted)]">/mes</span></div>
                <p className="text-[var(--muted)] text-sm mb-6">Para grandes operaciones.</p>
                <ul className="space-y-3 mb-8">
                  {['Empleados Ilimitados', 'API de Integración', 'Múltiples empresas', 'Asistente IA Avanzado', 'Gestor de Cuenta'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[var(--muted)]"><CheckCircle size={16} className="text-emerald-500" /> {item}</li>
                  ))}
                </ul>
                <Button variant="secondary" className="w-full">Contactar Ventas</Button>
              </Card>
            </div>
          </div>
        )}

        {/* VIEW: SUPPORT */}
        {currentView === 'support' && (
          <div className="max-w-3xl mx-auto px-6 py-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="text-center mb-12">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-purple-600">
                <HelpCircle size={32} />
              </div>
              <h2 className="text-4xl font-extrabold text-[var(--foreground)] mb-4">Centro de Ayuda</h2>
              <p className="text-[var(--muted)]">Estamos aquí para ayudarte en cada paso.</p>
            </div>

            <div className="grid gap-6">
              <Card className="p-6 flex items-center gap-4 hover:bg-[var(--card-bg)] transition-colors cursor-pointer group">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <MessageSquare size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[var(--foreground)]">Chat en Vivo</h3>
                  <p className="text-[var(--muted)] text-sm">Habla con nuestro equipo de soporte técnico (9am - 5pm).</p>
                </div>
                <ArrowRight size={20} className="text-slate-300 group-hover:text-indigo-600" />
              </Card>

              <Card className="p-6 flex items-center gap-4 hover:bg-[var(--card-bg)] transition-colors cursor-pointer group">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[var(--foreground)]">Soporte por Correo</h3>
                  <p className="text-[var(--muted)] text-sm">Envíanos un ticket y te responderemos en menos de 24h.</p>
                </div>
                <ArrowRight size={20} className="text-slate-300 group-hover:text-emerald-600" />
              </Card>

              <Card className="p-6 flex items-center gap-4 hover:bg-[var(--card-bg)] transition-colors cursor-pointer group">
                <div className="p-3 bg-orange-50 text-orange-600 rounded-xl group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  <FileText size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[var(--foreground)]">Documentación y Guías</h3>
                  <p className="text-[var(--muted)] text-sm">Aprende a configurar tu nómina paso a paso.</p>
                </div>
                <ArrowRight size={20} className="text-slate-300 group-hover:text-orange-600" />
              </Card>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default LandingPage;
