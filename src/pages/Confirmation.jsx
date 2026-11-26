import React from 'react';
import { SPECIALTIES, PROFESSIONALS, BRANCHES } from '../data/mockData';
import { CheckCircle2, Printer, Mail, Calendar } from 'lucide-react';

export default function Confirmation({ booking, setCurrentView }) {
  if (!booking) return null;

  const spec = SPECIALTIES.find((s) => s.id === booking.specialtyId);
  const prof = PROFESSIONALS.find((p) => p.id === booking.professionalId);
  const branch = BRANCHES.find((b) => b.id === booking.branchId);

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">¡Hora Agendada con Éxito!</h1>
          <p className="text-sm text-slate-600 flex items-center justify-center gap-1.5">
            <Mail className="w-4 h-4 text-teal-600" />
            <span>Comprobante y recordatorio programados para <strong>{booking.patientEmail}</strong></span>
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 text-sm">
          <div className="flex justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500">Código de Reserva:</span>
            <span className="font-bold text-teal-700">{booking.code}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Paciente:</span>
            <span className="font-semibold text-slate-900">{booking.patientName} ({booking.patientRut})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Previsión:</span>
            <span className="font-medium text-slate-900">{booking.insurance}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Especialidad:</span>
            <span className="font-semibold text-slate-900">{spec?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Profesional:</span>
            <span className="font-medium text-slate-900">{prof?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Sucursal:</span>
            <span className="font-medium text-slate-900">{branch?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Fecha y Hora:</span>
            <span className="font-bold text-slate-900">{booking.date} • {booking.time} hrs</span>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-2">
            <span className="text-slate-500">Estado / Abono Pagado:</span>
            <span className="font-bold text-emerald-700">
              {booking.status} (${booking.paidAmount.toLocaleString('es-CL')} CLP)
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir / Guardar PDF</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentView('patient')}
            className="flex-1 bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition"
          >
            <Calendar className="w-4 h-4" />
            <span>Ir a Mis Reservas</span>
          </button>
        </div>
      </div>
    </div>
  );
}
