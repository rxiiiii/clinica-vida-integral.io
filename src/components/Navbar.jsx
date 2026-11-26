import React, { useState } from 'react';
import { HeartPulse, CalendarPlus, User, LayoutDashboard, Menu, X, Stethoscope } from 'lucide-react';

export default function Navbar({ currentView, setCurrentView }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Inicio', icon: HeartPulse },
    { id: 'specialties', label: 'Especialidades y Médicos', icon: Stethoscope },
    { id: 'booking', label: 'Reservar Hora', icon: CalendarPlus, highlight: true },
    { id: 'patient', label: 'Portal Paciente', icon: User },
    { id: 'admin', label: 'Gestión Clínica', icon: LayoutDashboard },
  ];

  const handleNavigate = (id) => {
    setCurrentView(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm no-print">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Navegación principal">
        <div className="flex justify-between h-16 items-center">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="bg-teal-600 text-white p-2 rounded-lg">
              <HeartPulse className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <span className="font-bold text-lg text-slate-900 block leading-tight">Clínica Vida Integral</span>
              <span className="text-xs text-slate-500 block">Santiago • Maipú • Ñuñoa</span>
            </div>
          </button>

          {/* Menú Escritorio */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    item.highlight
                      ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm'
                      : isActive
                      ? 'bg-teal-50 text-teal-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Botón Móvil */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-expanded={mobileOpen}
            aria-label="Abrir menú de navegación"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menú Desplegable Móvil */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-1 border-t border-slate-100 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                    item.highlight
                      ? 'bg-teal-600 text-white'
                      : currentView === item.id
                      ? 'bg-teal-50 text-teal-700'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
