import React from 'react';
import { BRANCHES } from '../data/mockData';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16 no-print">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BRANCHES.map((branch) => (
            <div key={branch.id} className="bg-slate-800/60 p-5 rounded-xl border border-slate-700/60">
              <h3 className="text-white font-semibold text-base mb-2">{branch.name}</h3>
              <p className="text-sm flex items-start gap-2 mb-1.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{branch.address}</span>
              </p>
              <p className="text-sm flex items-center gap-2 mb-1.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                <span>{branch.phone}</span>
              </p>
              <p className="text-xs text-slate-400 flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                <span>Lun a Vie: 07:30 - 20:00 | Sáb: 08:30 - 14:00</span>
              </p>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-800 mt-8 pt-6 text-xs text-slate-400 flex flex-col sm:flex-row justify-between gap-2">
          <p>© 2026 Clínica Vida Integral — 12 años cuidando la salud en la Región Metropolitana.</p>
          <p>Plataforma con respaldo automatizado, control de acceso y trazabilidad clínica.</p>
        </div>
      </div>
    </footer>
  );
}
