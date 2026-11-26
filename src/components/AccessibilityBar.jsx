import React from 'react';
import { Eye, Type, ShieldCheck } from 'lucide-react';

export default function AccessibilityBar({ fontSizeLarge, setFontSizeLarge, highContrast, setHighContrast }) {
  return (
    <div className="bg-teal-950 text-teal-50 text-xs py-2 px-4 no-print" role="region" aria-label="Barra de accesibilidad y seguridad">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-400" aria-hidden="true" />
          <span>Conexión cifrada TLS • Convenios Fonasa, Isapres y Particular</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setFontSizeLarge(!fontSizeLarge)}
            aria-pressed={fontSizeLarge}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-teal-900 hover:bg-teal-800 transition"
          >
            <Type className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{fontSizeLarge ? 'Texto Normal' : 'Aumentar Texto (A+)'}</span>
          </button>
          <button
            type="button"
            onClick={() => setHighContrast(!highContrast)}
            aria-pressed={highContrast}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-teal-900 hover:bg-teal-800 transition"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{highContrast ? 'Contraste Estándar' : 'Alto Contraste'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
