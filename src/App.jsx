import React, { useState, useEffect } from 'react';
import { INITIAL_BOOKINGS, CAMPAIGNS } from './data/mockData';
import AccessibilityBar from './components/AccessibilityBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Specialties from './pages/Specialties';
import Booking from './pages/Booking';
import Confirmation from './pages/Confirmation';
import PatientPanel from './pages/PatientPanel';
import AdminPanel from './pages/AdminPanel';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [latestBooking, setLatestBooking] = useState(INITIAL_BOOKINGS[0]);
  const [preselectedData, setPreselectedData] = useState(null);
  const [campaigns, setCampaigns] = useState(CAMPAIGNS);

  // Accesibilidad
  const [fontSizeLarge, setFontSizeLarge] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  // Bitácora de auditoría
  const [auditLogs, setAuditLogs] = useState([
    { action: 'Inicio de sesión administrativo: Admin Central (Sucursal Santiago)', timestamp: '25/11/2026 22:15' },
    { action: 'Respaldo automático de base de datos ejecutado correctamente', timestamp: '25/11/2026 21:00' },
  ]);

  useEffect(() => {
    document.documentElement.classList.toggle('font-large', fontSizeLarge);
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [fontSizeLarge, highContrast]);

  const registerLog = (action) => {
    const now = new Date().toLocaleString('es-CL');
    setAuditLogs((prev) => [{ action, timestamp: now }, ...prev]);
  };

  const handleSelectSpecialtyForBooking = (specialtyId) => {
    setPreselectedData({ specialtyId });
    setCurrentView('booking');
  };

  const handleSelectProfessionalForBooking = (prof) => {
    setPreselectedData({
      specialtyId: prof.specialty,
      branchId: prof.branch,
      professionalId: prof.id,
    });
    setCurrentView('booking');
  };

  const handleCompleteBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setLatestBooking(newBooking);
    registerLog(`Nueva reserva registrada: ${newBooking.code} (${newBooking.patientName})`);
    setCurrentView('confirmation');
  };

  const handleCancelBooking = (code) => {
    setBookings((prev) =>
      prev.map((b) => (b.code === code ? { ...b, status: 'Cancelada' } : b))
    );
    registerLog(`Reserva ${code} cancelada por paciente; cupo liberado en agenda.`);
  };

  const handleRescheduleBooking = (code) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.code !== code) return b;
        const nextDay = new Date(b.date + 'T12:00:00');
        nextDay.setDate(nextDay.getDate() + 1);
        return { ...b, date: nextDay.toISOString().split('T')[0], status: 'Confirmada' };
      })
    );
    registerLog(`Reserva ${code} reprogramada automáticamente.`);
  };

  const handleUpdateStatus = (code, newStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.code === code ? { ...b, status: newStatus } : b))
    );
    registerLog(`Estado de cita ${code} actualizado a "${newStatus}" por usuario interno.`);
  };

  const handleAddCampaign = (newCampaign) => {
    setCampaigns((prev) => [newCampaign, ...prev]);
    registerLog(`Nueva campaña publicada en portal: "${newCampaign.title}"`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AccessibilityBar
        fontSizeLarge={fontSizeLarge}
        setFontSizeLarge={setFontSizeLarge}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
      />
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />

      <main className="flex-grow">
        {currentView === 'home' && (
          <Home
            setCurrentView={setCurrentView}
            onSelectSpecialtyForBooking={handleSelectSpecialtyForBooking}
            campaigns={campaigns}
          />
        )}
        {currentView === 'specialties' && (
          <Specialties onSelectProfessionalForBooking={handleSelectProfessionalForBooking} />
        )}
        {currentView === 'booking' && (
          <Booking preselectedData={preselectedData} onCompleteBooking={handleCompleteBooking} />
        )}
        {currentView === 'confirmation' && (
          <Confirmation booking={latestBooking} setCurrentView={setCurrentView} />
        )}
        {currentView === 'patient' && (
          <PatientPanel
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onRescheduleBooking={handleRescheduleBooking}
          />
        )}
        {currentView === 'admin' && (
          <AdminPanel
            bookings={bookings}
            onUpdateStatus={handleUpdateStatus}
            auditLogs={auditLogs}
            campaigns={campaigns}
            onAddCampaign={handleAddCampaign}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
