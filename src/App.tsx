import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PillarsSection } from './components/PillarsSection';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { AppointmentHelper } from './components/AppointmentHelper';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ScheduleAndLocationSection } from './components/ScheduleAndLocationSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileBottomBar } from './components/MobileBottomBar';
import { DentalService } from './data/clinicData';

export default function App() {
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<DentalService | null>(null);

  const handleExploreServices = () => {
    const el = document.getElementById('servicios');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenAppointmentHelper = () => {
    const el = document.getElementById('configurador') || document.getElementById('horarios');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F5] text-[#1E2320] flex flex-col antialiased selection:bg-[#5C6B5E] selection:text-white pb-14 md:pb-0">
      {/* Top Navigation */}
      <Navbar onOpenAppointmentModal={handleOpenAppointmentHelper} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onExploreServices={handleExploreServices}
          onOpenAppointmentHelper={handleOpenAppointmentHelper}
        />

        {/* 2. Clinical Rigor & Ethics Pillars */}
        <PillarsSection />

        {/* 3. Detailed Services Catalog (7 Specialties) */}
        <ServicesSection
          onSelectService={(service) => setSelectedServiceForModal(service)}
        />

        {/* 4. Interactive WhatsApp Appointment Configurator */}
        <AppointmentHelper />

        {/* 5. Patient Reviews & Testimonials */}
        <TestimonialsSection />

        {/* 6. Schedule, Real-Time Status & Location / Map */}
        <ScheduleAndLocationSection />

        {/* 7. Frequently Asked Questions */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Mobile Sticky Action Bar */}
      <MobileBottomBar onOpenConfigurator={handleOpenAppointmentHelper} />

      {/* Service Detail Modal (Desktop Center Dialog / Mobile Sheet) */}
      <ServiceDetailModal
        service={selectedServiceForModal}
        onClose={() => setSelectedServiceForModal(null)}
      />
    </div>
  );
}
