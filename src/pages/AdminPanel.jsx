import React, { useState } from 'react';
import { SPECIALTIES, PROFESSIONALS, BRANCHES } from '../data/mockData';
import { AlertTriangle, ShieldAlert, PlusCircle, FileSpreadsheet } from 'lucide-react';

export default function AdminPanel({ bookings, onUpdateStatus, auditLogs, campaigns, onAddCampaign }) {
  const [activeTab, setActiveTab] = useState('agenda');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Campaña Preventiva');
  const [newSummary, setNewSummary] = useState('');

  // Indicadores consolidados
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((acc, b) => acc + b.paidAmount, 0);
  const cancelledCount = bookings.filter((b) => b.status === 'Cancelada' || b.status === 'No asistida').length;

  const handleCreateCampaign = (e) => {
    e.preventDefault();
    onAddCampaign({
      id: Date.now(),
      category: newCategory,
      title: newTitle,
      summary: newSummary,
      date: 'Noviembre 2026',
      hasSubtitledVideo: true,
      downloadableGuide: 'Informativo_Clinica_2026.pdf',
    });
    setNewTitle('');
    setNewSummary('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Panel de Gestión Clínica y Dirección</h1>
          <p className="text-slate-600 text-sm">Agenda centralizada, control de asistencia, reportes consolidados y trazabilidad.</p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="self-start flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-800 no-print"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Exportar Reporte Consolidado</span>
        </button>
      </div>

      {/* Alertas Operativas */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-sm text-amber-900">
          <p className="font-bold">Alertas del Sistema en Tiempo Real:</p>
          <p>Alta demanda detectada en <strong>Kinesiología (Sucursal Ñuñoa)</strong> para esta semana. Cupos cancelados se reasignan automáticamente en el portal web.</p>
        </div>
      </div>

      {/* KPIs Consolidados */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase">Atenciones Registradas</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">{totalBookings}</p>
          <p className="text-xs text-teal-700 mt-1">Consolidado 3 sucursales</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase">Ingresos por Abonos Web</p>
          <p className="text-3xl font-bold text-emerald-700 mt-1">${totalRevenue.toLocaleString('es-CL')}</p>
          <p className="text-xs text-slate-500 mt-1">Conciliación automática</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase">Anulaciones / Inasistencias</p>
          <p className="text-3xl font-bold text-rose-700 mt-1">{cancelledCount}</p>
          <p className="text-xs text-slate-500 mt-1">Horas liberadas oportunamente</p>
        </div>
      </div>

      {/* Pestañas de Gestión */}
      <div className="flex gap-2 border-b border-slate-200 pb-2 no-print">
        <button
          type="button"
          onClick={() => setActiveTab('agenda')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold ${activeTab === 'agenda' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Agenda Centralizada
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('cms')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold ${activeTab === 'cms' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Contenidos y Campañas
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold ${activeTab === 'audit' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          Bitácora de Auditoría ({auditLogs.length})
        </button>
      </div>

      {/* Contenido Pestaña 1: Agenda Centralizada */}
      {activeTab === 'agenda' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
              <tr>
                <th className="p-4">Código</th>
                <th className="p-4">Paciente</th>
                <th className="p-4">Especialidad / Profesional</th>
                <th className="p-4">Sucursal</th>
                <th className="p-4">Fecha y Hora</th>
                <th className="p-4">Estado de Atención</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {bookings.map((b) => {
                const spec = SPECIALTIES.find((s) => s.id === b.specialtyId);
                const prof = PROFESSIONALS.find((p) => p.id === b.professionalId);
                const branch = BRANCHES.find((br) => br.id === b.branchId);
                return (
                  <tr key={b.code} className="hover:bg-slate-50">
                    <td className="p-4 font-bold text-teal-700">{b.code}</td>
                    <td className="p-4">
                      <div className="font-semibold text-slate-900">{b.patientName}</div>
                      <div className="text-xs text-slate-500">{b.patientRut} • {b.insurance}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-slate-900">{spec?.name}</div>
                      <div className="text-xs text-slate-500">{prof?.name}</div>
                    </td>
                    <td className="p-4 text-slate-700">{branch?.name}</td>
                    <td className="p-4 font-medium">{b.date} ({b.time})</td>
                    <td className="p-4">
                      <select
                        aria-label={`Estado de atención para ${b.patientName}`}
                        value={b.status}
                        onChange={(e) => onUpdateStatus(b.code, e.target.value)}
                        className="p-2 border border-slate-300 rounded-lg text-xs font-semibold bg-white"
                      >
                        <option value="Reservada">Reservada</option>
                        <option value="Confirmada">Confirmada</option>
                        <option value="Atendida">Atendida</option>
                        <option value="Cancelada">Cancelada</option>
                        <option value="No asistida">No asistida</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Contenido Pestaña 2: Gestor de Contenidos */}
      {activeTab === 'cms' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form onSubmit={handleCreateCampaign} className="bg-white p-6 rounded-xl border border-slate-200 space-y-4">
            <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-teal-600" />
              <span>Publicar Nueva Campaña o Noticia</span>
            </h2>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Categoría</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm bg-white"
              >
                <option value="Campaña Preventiva">Campaña Preventiva</option>
                <option value="Chequeo Preventivo">Chequeo Preventivo</option>
                <option value="Noticia Institucional">Noticia Institucional</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Título</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Ej: Operativo Dental Preventivo Diciembre"
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Descripción</label>
              <textarea
                required
                rows={3}
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                placeholder="Detalle de la campaña y sucursales adheridas..."
                className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
              />
            </div>
            <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-5 py-2.5 rounded-lg text-sm">
              Publicar en Portal
            </button>
          </form>

          <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3">
            <h2 className="font-bold text-lg text-slate-900">Contenidos Activos ({campaigns.length})</h2>
            {campaigns.map((c) => (
              <div key={c.id} className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-xs font-semibold text-teal-700">{c.category}</span>
                <h3 className="font-bold text-slate-900 text-sm">{c.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{c.summary}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contenido Pestaña 3: Bitácora de Trazabilidad */}
      {activeTab === 'audit' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3">
          <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-teal-600" />
            <span>Bitácora de Accesos y Modificaciones</span>
          </h2>
          <ul className="divide-y divide-slate-200 text-sm">
            {auditLogs.map((log, index) => (
              <li key={index} className="py-2.5 flex justify-between gap-4">
                <span className="text-slate-800">{log.action}</span>
                <span className="text-xs text-slate-500 shrink-0">{log.timestamp}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
