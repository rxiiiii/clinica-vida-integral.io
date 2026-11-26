import React, { useState } from 'react';
import { SPECIALTIES } from '../data/mockData';
import { Calendar, Search, FileDown, Subtitles, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Home({ setCurrentView, onSelectSpecialtyForBooking, campaigns }) {
  const [contentSearch, setContentSearch] = useState('');

  const filteredCampaigns = campaigns.filter(
    (c) =>
      c.title.toLowerCase().includes(contentSearch.toLowerCase()) ||
      c.summary.toLowerCase().includes(contentSearch.toLowerCase()) ||
      c.category.toLowerCase().includes(contentSearch.toLowerCase())
  );

  return (
    <div className="space-y-12">
      {/* Hero Institucional */}
      <section className="bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-block bg-teal-600/50 border border-teal-400/30 text-teal-100 text-xs font-semibold px-3 py-1 rounded-full">
              12 años en la Región Metropolitana
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Tu salud en un solo lugar, sin esperas ni llamadas.
            </h1>
            <p className="text-teal-100 text-base sm:text-lg max-w-xl">
              Agenda, reprograma o paga tus consultas médicas en nuestras sucursales de Santiago, Maipú y Ñuñoa con atención Fonasa, Isapre y Particular.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCurrentView('booking')}
                className="bg-white text-teal-900 hover:bg-teal-50 font-semibold px-6 py-3.5 rounded-xl flex items-center gap-2 shadow-lg transition"
              >
                <Calendar className="w-5 h-5 text-teal-700" aria-hidden="true" />
                <span>Reservar Hora Médica</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentView('specialties')}
                className="bg-teal-600/40 hover:bg-teal-600/60 border border-teal-300/30 text-white font-medium px-6 py-3.5 rounded-xl transition"
              >
                Ver Profesionales
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 space-y-4">
            <h2 className="font-semibold text-lg flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-300" aria-hidden="true" />
              <span>Atención Rápida y Centralizada</span>
            </h2>
            <ul className="space-y-3 text-sm text-teal-50">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                <span>Confirmación y recordatorios automáticos por correo electrónico.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                <span>Pago en línea seguro solo en prestaciones que requieren abono previo.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                <span>Historial unificado de reservas, comprobantes descargables y recetas.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Nuestras Especialidades</h2>
            <p className="text-slate-600 text-sm">Selecciona una especialidad para consultar disponibilidad inmediata.</p>
          </div>
          <button
            type="button"
            onClick={() => setCurrentView('specialties')}
            className="text-teal-700 font-semibold text-sm flex items-center gap-1 hover:underline"
          >
            <span>Explorar equipo completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SPECIALTIES.map((spec) => (
            <div key={spec.id} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-teal-500 transition shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className="font-bold text-lg text-slate-900">{spec.name}</h3>
                  {spec.requiresDeposit ? (
                    <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-medium">
                      Abono web
                    </span>
                  ) : (
                    <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-medium">
                      Pago en sucursal
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 mb-4">{spec.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectSpecialtyForBooking(spec.id)}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-teal-600 hover:text-white text-slate-800 font-medium rounded-lg text-sm transition"
              >
                Agendar {spec.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Campañas y Contenidos con Buscador */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Campañas de Prevención y Noticias</h2>
              <p className="text-sm text-slate-600">Material educativo accesible, guías descargables y cápsulas con subtítulos.</p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" aria-hidden="true" />
              <input
                type="search"
                value={contentSearch}
                onChange={(e) => setContentSearch(e.target.value)}
                placeholder="Buscar campañas, vacunación..."
                aria-label="Buscar contenidos institucionales"
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:border-teal-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredCampaigns.map((item) => (
              <article key={item.id} className="border border-slate-200 rounded-xl p-5 flex flex-col justify-between bg-slate-50/60">
                <div>
                  <span className="text-xs font-semibold text-teal-700 uppercase tracking-wide">{item.category}</span>
                  <h3 className="font-bold text-slate-900 mt-1 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 mb-4">{item.summary}</p>
                </div>
                <div className="space-y-2 pt-3 border-t border-slate-200">
                  {item.hasSubtitledVideo && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
                      <Subtitles className="w-4 h-4 text-teal-600" aria-hidden="true" />
                      <span>Incluye video informativo con subtítulos (CC)</span>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => alert(`Descargando documento: ${item.downloadableGuide}`)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900"
                  >
                    <FileDown className="w-4 h-4" aria-hidden="true" />
                    <span>Descargar guía ({item.downloadableGuide})</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
