import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ChevronUp } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import SpecialtiesPage from './pages/SpecialtiesPage';
import DoctorsPage from './pages/DoctorsPage';
import NewsPage from './pages/NewsPage';
import ContactPage from './pages/ContactPage';
import DoctorDetailPage from './pages/DoctorDetailPage';
import NewsDetailPage from './pages/NewsDetailPage';
import SpecialtyDetailPage from './pages/SpecialtyDetailPage';
import BookingModal from './components/BookingModal';
import ResultsLookupPage from './pages/ResultsLookupPage';
import MyAppointmentsPage from './pages/MyAppointmentsPage';
import MyResultsPage from './pages/MyResultsPage';
import FAQPage from './pages/FAQPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminAppointments from './pages/admin/AdminAppointments';
import AdminDoctors from './pages/admin/AdminDoctors';
import AdminSpecialties from './pages/admin/AdminSpecialties';
import AdminNews from './pages/admin/AdminNews';
import AdminResults from './pages/admin/AdminResults';
import DoctorPortal from './pages/doctor/DoctorPortal';
import AuthPage from './pages/AuthPage';
import ChatbotWidget from './components/ChatbotWidget';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBooking = (doctorName?: string) => {
    setSelectedDoctor(doctorName);
    setIsBookingModalOpen(true);
  };

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Admin routes — no Header/Footer */}
        <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
        <Route path="/admin/appointments" element={<AdminLayout><AdminAppointments /></AdminLayout>} />
        <Route path="/admin/doctors" element={<AdminLayout><AdminDoctors /></AdminLayout>} />
        <Route path="/admin/specialties" element={<AdminLayout><AdminSpecialties /></AdminLayout>} />
        <Route path="/admin/news" element={<AdminLayout><AdminNews /></AdminLayout>} />
        <Route path="/admin/results" element={<AdminLayout><AdminResults /></AdminLayout>} />

        {/* Doctor portal */}
        <Route path="/doctor/*" element={<DoctorPortal />} />

        {/* Auth */}
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />

        {/* Public routes */}
        <Route path="/*" element={
          <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
            <Header onOpenBooking={() => openBooking()} />
            <main>
              <Routes>
                <Route path="/" element={<Home onOpenBooking={openBooking} />} />
                <Route path="/about" element={<About />} />
                <Route path="/specialties" element={<SpecialtiesPage />} />
                <Route path="/specialties/:id" element={<SpecialtyDetailPage onOpenBooking={openBooking} />} />
                <Route path="/doctors" element={<DoctorsPage onOpenBooking={openBooking} />} />
                <Route path="/doctors/:id" element={<DoctorDetailPage onOpenBooking={openBooking} />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/news/:id" element={<NewsDetailPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/results" element={<ResultsLookupPage />} />
                <Route path="/my-appointments" element={<MyAppointmentsPage />} />
                <Route path="/my-results" element={<MyResultsPage />} />
                <Route path="/faq" element={<FAQPage />} />
              </Routes>
            </main>
            <Footer />
            <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} doctorName={selectedDoctor} />
            <ChatbotWidget />
            <button onClick={scrollToTop} className={`fixed bottom-8 right-8 p-4 bg-blue-600 text-white rounded-full shadow-2xl transition-all duration-300 z-40 hover:bg-blue-700 hover:-translate-y-1 ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
              <ChevronUp size={24} />
            </button>
          </div>
        } />
      </Routes>
    </Router>
  );
}
