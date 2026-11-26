import React, { useState } from 'react';
import { PROFESSIONALS, SPECIALTIES, BRANCHES } from '../data/mockData';
import { Search, MapPin, Video, Calendar } from 'lucide-react';

export default function Specialties({ onSelectProfessionalForBooking }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedModality, setSelectedModality] = useState('all');

  const filteredProfessionals = PROFESSIONALS.filter((prof) => {
    const matchesName = prof.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBranch = selectedBranch === 'all' || prof.branch === selectedBranch;
    const matchesSpec = selectedSpecialty === 'all' || prof.specialty === selectedSpecialty;
    const matchesModality = selectedModality === 'all' || prof.modality.includes(selectedModality);
    return matchesName && matchesBranch && matchesSpec && matchesModality;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Especialidades y Equipo Clínico</h1>
        <p className="text-slate-600 mt-1">Filtra por sucursal, especialidad o modalidad de atención para ver horarios disponibles.</p>
      </div>

      {/* Filtros */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="prof-search" className="block text-xs font-semibold text-slate-700 mb-1">Buscar Profesional</label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              id="prof-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Ej: Dra. Camila..."
              className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="filter-specialty" className="block text-xs font-semibold text-slate-700 mb-1">Especialidad</label>
          <select
            id="filter-specialty"
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="w-full py-2 px-3 border border-slate-300 rounded-lg text-sm bg-white"
          >
            <option value="all">Todas las especialidades</option>
            {SPECIALTIES.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-branch" className="block text-xs font-semibold text-slate-700 mb-1">Sucursal</label>
          <select
            id="filter-branch"
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full py-2 px-3 border border-slate-300 rounded-lg text-sm bg-white"
          >
            <option value="all">Todas las sucursales</option>
            {BRANCHES.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-modality" className="block text-xs font-semibold text-slate-700 mb-1">Modalidad</label>
          <select
            id="filter-modality"
            value={selectedModality}
            onChange={(e) => setSelectedModality(e.target.value)}
            className="w-full py-2 px-3 border border-slate-300 rounded-lg text-sm bg-white"
          >
            <option value="all">Presencial y Telemedicina</option>
            <option value="Presencial">Presencial</option>
            <option value="Telemedicina">Telemedicina</option>
          </select>
        </div>
      </div>

      {/* Listado de Profesionales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProfessionals.map((prof) => {
          const spec = SPECIALTIES.find((s) => s.id === prof.specialty);
          const branch = BRANCHES.find((b) => b.id === prof.branch);
          return (
            <div key={prof.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-block bg-teal-50 text-teal-800 text-xs font-semibold px-2.5 py-1 rounded-md mb-2">
                  {spec?.name}
                </span>
                <h2 className="text-lg font-bold text-slate-900">{prof.name}</h2>
                <div className="mt-3 space-y-1.5 text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>{branch?.name}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Video className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>{prof.modality}</span>
                  </p>
                </div>
                <div className="mt-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Próximos horarios hoy:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {prof.slots.map((slot) => (
                      <span key={slot} className="text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded font-medium">
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProfessionalForBooking(prof)}
                className="mt-6 w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 px-4 rounded-lg text-sm flex items-center justify-center gap-2 transition"
              >
                <Calendar className="w-4 h-4" />
                <span>Reservar con Profesional</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
