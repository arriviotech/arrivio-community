import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';

import { useAuth } from '../context/AuthContext';
import { SITE_NAME } from '../utils/seo';
import Navbar from '../components/layout/Navbar';
import SideNav from '../components/layout/SideNav';
import BottomNav from '../components/layout/BottomNav';
import MobileTopBar from '../components/layout/MobileTopBar';
import Footer from '../components/layout/Footer';
import Hero from '../components/landing/Hero';
import Clients from '../components/landing/Clients';
import Clubs from '../components/landing/Clubs';
import Events from '../components/landing/Events';
import LoginModal from '../components/modals/LoginModal';
import Dashboard from '../components/dashboard/Dashboard';
import WhySection from '../components/landing/WhySection';
import DailySection from '../components/landing/DailySection';

const EventsPage = lazy(() => import('../pages/Events'));
const ClubsPage = lazy(() => import('../pages/Clubs'));
const CommunityPage = lazy(() => import('../pages/Community'));
const DailyPage = lazy(() => import('../pages/Daily'));
const AccountPage = lazy(() => import('../pages/Account'));
const PaymentPage = lazy(() => import('../pages/Payment'));
const PlanEventPage = lazy(() => import('../pages/PlanEvent'));
const AdminLogin = lazy(() => import('../pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const NotFound = lazy(() => import('../pages/NotFound'));

const RouteFallback = () => (
  <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
    <div className="w-8 h-8 rounded-full border-2 border-transparent animate-spin" style={{ borderTopColor: 'var(--accent)', borderRightColor: 'var(--accent)' }} />
  </div>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const Landing = () => (
  <main style={{ background: 'var(--bg-primary)' }}>
    <Helmet>
      <title>{SITE_NAME}</title>
    </Helmet>
    <Hero /><Clients /><WhySection /><Clubs /><Events /><DailySection />
  </main>
);

const AdminRoutes = () => (
  <Suspense fallback={<RouteFallback />}>
    <Routes>
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="*" element={<AdminDashboard />} />
    </Routes>
  </Suspense>
);

const MemberRoutes = () => (
  <div className="flex min-h-screen" style={{ background: 'var(--bg-primary)' }}>
    <SideNav />
    {/* md+: shifts right by 220px (sidebar width). Mobile: no left margin */}
    <div className="flex-1 flex flex-col min-w-0 md:ml-[220px] pb-[72px] md:pb-0">
      <MobileTopBar />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/clubs" element={<ClubsPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/daily" element={<DailyPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/plan-event" element={<PlanEventPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
    </div>
    <BottomNav />
  </div>
);

const GuestRoutes = () => (
  <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="*" element={
          <>
            <Navbar />
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/landing" element={<Landing />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/clubs" element={<ClubsPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/daily" element={<DailyPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/plan-event" element={<PlanEventPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
          </>
        } />
      </Routes>
    </Suspense>
  </div>
);

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Router>
      <ScrollToTop />
      <LoginModal />
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
      {user?.role === 'admin' ? <AdminRoutes /> : user ? <MemberRoutes /> : <GuestRoutes />}
    </Router>
  );
};

export default AppRoutes;
