import React, { useState, useEffect } from 'react';
import { SPECIALTIES, BRANCHES, PROFESSIONALS } from '../data/mockData';
import { CreditCard, MailCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Booking({ preselectedData, onCompleteBooking }) {
  const [specialtyId, setSpecialtyId] = useState(preselectedData?.specialtyId || 'med-general');
  const [branchId, setBranchId] = useState(preselectedData?.branchId || 'santiago');
  const [professionalId, setProfessionalId] = useState(preselectedData?.professionalId || '');
  const [date, setDate] = useState('2026-11-30');
  const [time, setTime] = useState('');

  // Datos de registro/identificación del paciente
  const [patientName, setPatientName] = useState('');
  const [patientRut, setPatientRut] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [insurance, setInsurance] = useState('Fonasa');
  const [emailVerifiedNotice, setEmailVerifiedNotice] = useState(false);
  const [cardNumber, setCardNumber] = useState('');

  const availableProfessionals = PROFESSIONALS.filter(
    (p) => p.specialty === specialtyId && (branchId === 'all' || p.branch === branchId)
  );

  useEffect(() => {
    if (availableProfessionals.length > 0 && !availableProfessionals.some((p) => p.id === Number(professionalId))) {
      setProfessionalId(availableProfessionals[0].id);
      setTime(availableProfessionals[0].slots[0]);
    }
  }, [specialtyId, branchId]);

  const currentSpecialty = SPECIALTIES.find((s) => s.id === specialtyId);
  const selectedProf = PROFESSIONALS.find((p) => p.id === Number(professionalId)) || availableProfessionals[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedProf) return;

    const newBooking = {
      code: `CVI-${Math.floor(1000 + Math.random() * 9000)}`,
      patientName,
      patientRut,
      patientEmail,
      patientPhone,
      insurance,
      specialtyId,
      professionalId: selectedProf.id,
      branchId: selectedProf.branch,
      date,
      time: time || selectedProf.slots[0],
      status: currentSpecialty?.requiresDeposit ? 'Confirmada' : 'Reservada',
      paidAmount: currentSpecialty?.requiresDeposit ? currentSpecialty.depositAmount : 0,
    };

    onCompleteBooking(newBooking);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Reserva de Hora Médica</h1>
        <p className="text-slate-600 text-sm mt-1">Completa los datos para agendar tu atención y recibir confirmación automática.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
        {/* Paso 1: Prestación y Sucursal */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 border-b pb-2">1. Selecciona Especialidad, Sucursal y Horario</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="book-spec" className="block text-sm font-medium text-slate-700 mb-1">Especialidad</label>
              <select
                id="book-spec"
                value={specialtyId}
                onChange={(e) => setSpecialtyId(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white"
              >
                {SPECIALTIES.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="book-branch" className="block text-sm font-medium text-slate-700 mb-1">Sucursal</label>
              <select
                id="book-branch"
                value={branchId}
                onChange={(e) => setBranchId(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white"
              >
                {BRANCHES.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
          </div>

          {availableProfessionals.length === 0 ? (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>No hay profesionales de esta especialidad en la sucursal seleccionada. Prueba cambiando de sucursal.</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="book-prof" className="block text-sm font-medium text-slate-700 mb-1">Profesional</label>
                <select
                  id="book-prof"
                  value={selectedProf?.id || ''}
                  onChange={(e) => setProfessionalId(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white"
                >
                  {availableProfessionals.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="book-date" className="block text-sm font-medium text-slate-700 mb-1">Fecha</label>
                <input
                  id="book-date"
                  type="date"
                  required
                  value={date}
                  min="2026-11-26"
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label htmlFor="book-time" className="block text-sm font-medium text-slate-700 mb-1">Bloque Horario</label>
                <select
                  id="book-time"
                  value={time || selectedProf?.slots[0]}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white"
                >
                  {selectedProf?.slots.map((slot) => (
                    <option key={slot} value={slot}>{slot} hrs</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Paso 2: Datos del Paciente */}
        <div className="space-y-4 pt-2">
          <h2 className="text-lg font-bold text-slate-900 border-b pb-2">2. Identificación del Paciente</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pat-name" className="block text-sm font-medium text-slate-700 mb-1">Nombre Completo *</label>
              <input
                id="pat-name"
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Ej: Valentina Muñoz"
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label htmlFor="pat-rut" className="block text-sm font-medium text-slate-700 mb-1">RUT / Documento de Identidad *</label>
              <input
                id="pat-rut"
                type="text"
                required
                value={patientRut}
                onChange={(e) => setPatientRut(e.target.value)}
                placeholder="Ej: 19.876.543-2"
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label htmlFor="pat-email" className="block text-sm font-medium text-slate-700 mb-1">Correo Electrónico *</label>
              <div className="flex gap-2">
                <input
                  id="pat-email"
                  type="email"
                  required
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  placeholder="paciente@correo.cl"
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                />
                <button
                  type="button"
                  onClick={() => patientEmail && setEmailVerifiedNotice(true)}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold shrink-0"
                >
                  Validar Correo
                </button>
              </div>
              {emailVerifiedNotice && (
                <p className="text-xs text-emerald-700 mt-1 flex items-center gap-1">
                  <MailCheck className="w-3.5 h-3.5" /> Enlace de validación enviado a {patientEmail}.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="pat-phone" className="block text-sm font-medium text-slate-700 mb-1">Teléfono Móvil *</label>
              <input
                id="pat-phone"
                type="tel"
                required
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="+56 9 8765 4321"
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label htmlFor="pat-insurance" className="block text-sm font-medium text-slate-700 mb-1">Previsión de Salud</label>
              <select
                id="pat-insurance"
                value={insurance}
                onChange={(e) => setInsurance(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white"
              >
                <option value="Fonasa">Fonasa</option>
                <option value="Isapre">Isapre</option>
                <option value="Particular">Particular</option>
              </select>
            </div>
          </div>
        </div>

        {/* Paso 3: Abono en línea si corresponde */}
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900 border-b pb-2">3. Modalidad de Pago</h2>
          {currentSpecialty?.requiresDeposit ? (
            <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-teal-950 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-teal-700" />
                  Abono previo requerido para {currentSpecialty.name}
                </span>
                <span className="font-bold text-teal-800">
                  ${currentSpecialty.depositAmount.toLocaleString('es-CL')} CLP
                </span>
              </div>
              <input
                type="text"
                required
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="Número de tarjeta Webpay / Débito / Crédito (Ej: 4532 •••• •••• 1234)"
                aria-label="Número de tarjeta para pago en línea"
                className="w-full p-2.5 border border-teal-300 rounded-lg text-sm bg-white"
              />
            </div>
          ) : (
            <p className="text-sm text-slate-600 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              Esta prestación no requiere abono previo. El pago se realiza directamente en recepción el día de tu atención (Valor referencial: ${currentSpecialty?.price.toLocaleString('es-CL')} CLP).
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={availableProfessionals.length === 0}
          className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white font-bold py-3.5 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 transition"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>{currentSpecialty?.requiresDeposit ? 'Pagar Abono y Confirmar Hora' : 'Confirmar Reserva de Hora'}</span>
        </button>
      </form>
    </div>
  );
}
