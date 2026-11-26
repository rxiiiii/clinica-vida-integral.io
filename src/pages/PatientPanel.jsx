import React, { useState } from 'react';
import { SPECIALTIES, PROFESSIONALS, BRANCHES } from '../data/mockData';
import { KeyRound, RefreshCw, XCircle, Printer, CheckCircle2 } from 'lucide-react';

export default function PatientPanel({ bookings, onCancelBooking, onRescheduleBooking }) {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [passwordSaved, setPasswordSaved] = useState(false);

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    setPasswordSaved(true);
    setNewPassword('');
    setTimeout(() => {
      setShowPasswordModal(false);
      setPasswordSaved(false);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Portal del Paciente</h1>
          <p className="text-slate-600 text-sm">Gestiona tus citas médicas, reprogramaciones, comprobantes de pago y credenciales.</p>
        </div>
        <button
          type="button"
          onClick={() => setShowPasswordModal(!showPasswordModal)}
          className="self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl text-sm font-semibold text-slate-700"
        >
          <KeyRound className="w-4 h-4 text-teal-600" />
          <span>Cambiar / Recuperar Contraseña</span>
        </button>
      </div>

      {showPasswordModal && (
        <form onSubmit={handlePasswordUpdate} className="bg-teal-50 border border-teal-200 rounded-xl p-5 max-w-md space-y-3">
          <h2 className="font-bold text-teal-950 text-sm">Actualizar Contraseña de Acceso</h2>
          <input
            type="password"
            required
            minLength={6}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Nueva contraseña (mínimo 6 caracteres)"
            className="w-full p-2.5 border border-teal-300 rounded-lg text-sm bg-white"
          />
          <button type="submit" className="bg-teal-700 text-white px-4 py-2 rounded-lg text-xs font-semibold">
            Guardar Nueva Contraseña
          </button>
          {passwordSaved && (
            <p className="text-xs text-emerald-700 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Contraseña actualizada con cifrado seguro.
            </p>
          )}
        </form>
      )}

      {/* Listado de Reservas y Pagos */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Historial de Reservas y Pagos ({bookings.length})</h2>
        {bookings.map((b) => {
          const spec = SPECIALTIES.find((s) => s.id === b.specialtyId);
          const prof = PROFESSIONALS.find((p) => p.id === b.professionalId);
          const branch = BRANCHES.find((br) => br.id === b.branchId);
          const isCancelled = b.status === 'Cancelada';

          return (
            <div key={b.code} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-teal-700 text-sm">{b.code}</span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      isCancelled
                        ? 'bg-rose-100 text-rose-800'
                        : b.status === 'Atendida'
                        ? 'bg-slate-200 text-slate-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {b.status}
                  </span>
                  <span className="text-xs text-slate-500">• Previsión: {b.insurance}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-base">
                  {spec?.name} — {prof?.name}
                </h3>
                <p className="text-sm text-slate-600">
                  {branch?.name} • <strong>{b.date} a las {b.time} hrs</strong> • Paciente: {b.patientName}
                </p>
                <p className="text-xs text-slate-500">
                  Abono pagado en línea: <strong>${b.paidAmount.toLocaleString('es-CL')} CLP</strong>
                </p>
              </div>

              <div className="flex flex-wrap gap-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Comprobante</span>
                </button>

                {!isCancelled && b.status !== 'Atendida' && (
                  <>
                    <button
                      type="button"
                      onClick={() => onRescheduleBooking(b.code)}
                      className="px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Reprogramar (+1 día)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onCancelBooking(b.code)}
                      className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancelar Hora</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
