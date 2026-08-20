import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';

// Register ScrollTrigger globally at module scope to prevent React lifecycle race conditions
gsap.registerPlugin(ScrollTrigger);

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import FeatureSection from './components/FeatureSection';
import GallerySection from './components/GallerySection';
import MembershipPlans from './components/MembershipPlans';
import PremiumBanner from './components/PremiumBanner';
import ContactSection from './components/ContactSection';
import MemberProfile from './components/MemberProfile';
import AuthModal from './components/AuthModal';

// Admin Page Imports
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminMembers from './pages/admin/AdminMembers';
import AdminMemberships from './pages/admin/AdminMemberships';
import AdminPayments from './pages/admin/AdminPayments';
import AdminAttendance from './pages/admin/AdminAttendance';
import AdminTrainers from './pages/admin/AdminTrainers';
import AdminReports from './pages/admin/AdminReports';
import AdminNotifications from './pages/admin/AdminNotifications';
import AdminSubscriptions from './pages/admin/AdminSubscriptions';
import AdminRenewals from './pages/admin/AdminRenewals';
import AdminReceipts from './pages/admin/AdminReceipts';

import { apiService } from './services/api';
import { adminApiService } from './services/adminApi';
import './App.css';

function App() {
  // --- CLIENT ROUTER SETUP ---
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (newPath) => {
    window.history.pushState({}, '', newPath);
    setPath(newPath);
  };

  // --- ROUTE MAPS & ACCESS GUARDS ---
  const isAdminRoute = path.startsWith('/admin');

  // --- MEMBER SYSTEM STATE ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);
  const [currentTab, setCurrentTab] = useState('home'); // 'home' | 'profile'
  const [authModal, setAuthModal] = useState({
    isOpen: false,
    type: 'login',
    message: '',
    redirectTab: ''
  });

  // --- TOAST NOTIFICATION STATE ---
  const [toast, setToast] = useState({
    isOpen: false,
    message: '',
    type: 'success'
  });

  const showToast = (message, type = 'success') => {
    setToast({ isOpen: true, message, type });
  };

  useEffect(() => {
    if (toast.isOpen) {
      const timer = setTimeout(() => {
        setToast((prev) => ({ ...prev, isOpen: false }));
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast.isOpen]);

  // --- CONFIRMATION MODAL STATE ---
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  const showConfirm = (title, message, onConfirm) => {
    setConfirmModal({
      isOpen: true,
      title,
      message,
      onConfirm: () => {
        onConfirm();
        setConfirmModal((prev) => ({ ...prev, isOpen: false }));
      }
    });
  };

  // --- DYNAMIC SECTION SCROLL-SPY ACCENT COLOR SCHEME ---
  const [activeSection, setActiveSection] = useState('home');
  const orbRef = useRef(null);
  const cursorGlowRef = useRef(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const sectionThemes = {
    home: { active: '#22C55E', glow: 'rgba(34, 197, 94, 0.10)', x: '-30%', y: '-20%', scale: 1.0, opacity: 0.10 },
    about: { active: '#22C55E', glow: 'rgba(34, 197, 94, 0.08)', x: '25%', y: '-10%', scale: 0.85, opacity: 0.08 },
    features: { active: '#22C55E', glow: 'rgba(34, 197, 94, 0.10)', x: '-20%', y: '15%', scale: 1.1, opacity: 0.10 },
    gallery: { active: '#22C55E', glow: 'rgba(34, 197, 94, 0.10)', x: '30%', y: '20%', scale: 0.9, opacity: 0.10 },
    membership: { active: '#22C55E', glow: 'rgba(34, 197, 94, 0.10)', x: '-15%', y: '-5%', scale: 1.05, opacity: 0.10 },
    contact: { active: '#22C55E', glow: 'rgba(34, 197, 94, 0.10)', x: '10%', y: '25%', scale: 0.95, opacity: 0.10 }
  };

  useEffect(() => {
    if (currentTab !== 'home' || isAdminRoute) return;

    const sections = ['home', 'about', 'features', 'gallery', 'membership', 'contact'];
    
    const ctx = gsap.context(() => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: 'top 20%',
          end: 'bottom 20%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });

      // Cross-section smooth overlap reveals for visual continuity
      const revealSections = ['about', 'features', 'gallery', 'membership', 'contact'];
      revealSections.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;

        gsap.fromTo(section,
          { yPercent: 12, opacity: 0.92 },
          {
            yPercent: 0,
            opacity: 1,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'top 30%',
              scrub: true
            }
          }
        );
      });
      
      // Refresh ScrollTrigger to calculate offsets correctly
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, [currentTab, isAdminRoute]);

  // GSAP animation for shifting ambient orb and active CSS color variable
  useEffect(() => {
    if (currentTab !== 'home' || isAdminRoute) return;

    const theme = sectionThemes[activeSection] || sectionThemes.home;

    if (orbRef.current) {
      gsap.to(orbRef.current, {
        backgroundColor: theme.glow,
        xPercent: parseFloat(theme.x),
        yPercent: parseFloat(theme.y),
        scale: theme.scale,
        opacity: theme.opacity,
        duration: 1.2,
        ease: 'power2.out'
      });
    }

    gsap.to(document.documentElement, {
      '--accent-active-color': theme.active,
      duration: 0.8,
      ease: 'power2.out'
    });
  }, [activeSection, currentTab, isAdminRoute]);

  // Desktop-only extremely subtle cursor follower
  useEffect(() => {
    if (isAdminRoute || currentTab !== 'home') return;
    
    // Check if it is a touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice || window.innerWidth < 1024) return;

    const onMouseMove = (e) => {
      if (cursorGlowRef.current) {
        gsap.to(cursorGlowRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.8,
          ease: 'power3.out'
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [currentTab, isAdminRoute]);

  // Force scroll to top on page reload / initial load
  useEffect(() => {
    window.scrollTo(0, 0);
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Back to Top button scroll listener
  useEffect(() => {
    if (isAdminRoute || currentTab !== 'home') {
      setShowBackToTop(false);
      return;
    }

    const handleScroll = () => {
      // Show if scrolled past 400px
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentTab, isAdminRoute]);

  // --- ADMIN ERP STATE ---
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [adminActiveTab, setAdminActiveTab] = useState('dashboard');
  const [authHydrated, setAuthHydrated] = useState(false);

  // Session Hydrations on Mount
  useEffect(() => {
    // Member hydration
    const member = apiService.getCurrentUser();
    if (member) {
      setIsAuthenticated(true);
      setUserData(member);
    }

    // Admin hydration
    const admin = adminApiService.getCurrentAdmin();
    if (admin) {
      setIsAdminAuthenticated(true);
      setAdminUser(admin);
    }
    setAuthHydrated(true);
  }, []);

  // --- LENIS SMOOTH SCROLL & GSAP SETUP ---
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    // Connect Lenis to ScrollTrigger's update loop
    lenis.on('scroll', ScrollTrigger.update);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Cleanup on unmount
    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Guard member routes
  useEffect(() => {
    if (currentTab === 'profile' && !isAuthenticated && !isAdminRoute) {
      setCurrentTab('home');
      setAuthModal({
        isOpen: true,
        type: 'login',
        message: 'Please sign in to view your profile.',
        redirectTab: 'profile'
      });
    }
  }, [currentTab, isAuthenticated, isAdminRoute]);

  // Synchronize admin tab from path
  useEffect(() => {
    if (path.startsWith('/admin')) {
      const segment = path.split('/')[2] || 'dashboard';
      if (['dashboard', 'members', 'memberships', 'payments', 'attendance', 'trainers', 'reports', 'notifications'].includes(segment)) {
        setAdminActiveTab(segment);
      }
    }
  }, [path]);

  // Guard admin routes
  useEffect(() => {
    if (authHydrated && isAdminRoute && path !== '/admin/login' && !isAdminAuthenticated) {
      navigateTo('/admin/login');
    }
  }, [path, isAdminRoute, isAdminAuthenticated, authHydrated]);

  // Redirect authenticated admin away from login page
  useEffect(() => {
    if (authHydrated && path === '/admin/login' && isAdminAuthenticated) {
      navigateTo('/admin');
    }
  }, [path, isAdminAuthenticated, authHydrated]);

  // --- MEMBER LOGICS ---
  const handleOpenAuth = (type = 'login', redirectTab = '') => {
    setAuthModal({
      isOpen: true,
      type,
      message: 'Create an account or sign in to continue.',
      redirectTab
    });
  };

  const handleAuthSuccess = (user) => {
    setIsAuthenticated(true);
    setUserData(user);
    showToast(`Welcome back, ${user.name}!`, 'success');
    if (authModal.redirectTab) {
      setCurrentTab(authModal.redirectTab);
    } else {
      setCurrentTab('profile');
    }
  };

  const handleLogout = async () => {
    await apiService.logout();
    setIsAuthenticated(false);
    setUserData(null);
    setCurrentTab('home');
    navigateTo('/');
    showToast('Logged out successfully.', 'info');
  };

  const handleUpdateUserData = async (updates) => {
    const result = await apiService.updateProfile(updates);
    setUserData(result);
    showToast('Profile details updated successfully.', 'success');
  };

  const handleSelectPlan = (planTier, price, benefits) => {
    showConfirm(
      'Upgrade Plan',
      `Are you sure you want to upgrade your membership to the ${planTier.toUpperCase()} package for ₹${price}/month?`,
      async () => {
        try {
          const updated = await apiService.selectMembershipPlan(planTier, price, benefits);
          setUserData(updated);
          showToast(`Successfully upgraded to ${planTier} Tier!`, 'success');
        } catch (err) {
          showToast(`Error: ${err.message}`, 'error');
        }
      }
    );
  };

  useEffect(() => {
    if (path.startsWith('/admin')) return;

    const sections = ['home', 'about', 'features', 'gallery', 'membership', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [path]);

  const handleAdminLogout = async () => {
    await adminApiService.adminLogout();
    setIsAdminAuthenticated(false);
    setAdminUser(null);
    navigateTo('/admin/login');
  };

  const handleSetAdminActiveTab = (tabId) => {
    setAdminActiveTab(tabId);
    navigateTo(`/admin/${tabId}`);
  };

  if (isAdminRoute) {
    if (path === '/admin/login') {
      return (
        <AdminLogin 
          onAuthSuccess={(user) => {
            setIsAdminAuthenticated(true);
            setAdminUser(user);
            navigateTo('/admin');
          }}
        />
      );
    }

    const renderAdminTabContent = () => {
      switch (adminActiveTab) {
        case 'members':
          return <AdminMembers onNavigateToTab={handleSetAdminActiveTab} />;
        case 'memberships':
          return <AdminMemberships onNavigateToTab={handleSetAdminActiveTab} />;
        case 'payments':
          return <AdminPayments />;
        case 'attendance':
          return <AdminAttendance />;
        case 'trainers':
          return <AdminTrainers />;
        case 'subscriptions':
          return <AdminSubscriptions />;
        case 'renewals':
          return <AdminRenewals />;
        case 'receipts':
          return <AdminReceipts />;
        case 'analytics':
        case 'reports':
          return <AdminReports />;
        case 'notifications':
          return <AdminNotifications />;
        case 'dashboard':
        default:
          return <AdminDashboard onNavigateToTab={handleSetAdminActiveTab} />;
      }
    };

    return (
      <AdminLayout
        activeTab={adminActiveTab}
        setActiveTab={handleSetAdminActiveTab}
        adminUser={adminUser}
        onLogout={handleAdminLogout}
      >
        {renderAdminTabContent()}
      </AdminLayout>
    );
  }

  // --- RENDER PUBLIC/MEMBER WEBSITE ---
  const renderActiveView = () => {
    if (currentTab === 'profile' && isAuthenticated) {
      return (
        <MemberProfile 
          userData={userData}
          onUpdateUserData={handleUpdateUserData}
          onLogout={handleLogout}
          setCurrentTab={setCurrentTab}
        />
      );
    }

    return (
      <div className="animate-fade-in">
        <Hero 
          isAuthenticated={isAuthenticated} 
          onOpenAuth={handleOpenAuth} 
          setCurrentTab={setCurrentTab} 
        />
        <AboutSection />
        <FeatureSection />
        <GallerySection />
        
        <MembershipPlans 
          isAuthenticated={isAuthenticated} 
          userData={userData}
          onOpenAuth={handleOpenAuth}
          onSelectPlan={handleSelectPlan}
        />
        
        <PremiumBanner 
          isAuthenticated={isAuthenticated} 
          onOpenAuth={handleOpenAuth} 
          setCurrentTab={setCurrentTab} 
        />
        
        <ContactSection />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col justify-between relative overflow-x-hidden">
      <div className="noise-overlay" />
      
      {/* Cinematic Background Shifting Ambient Orb */}
      {currentTab === 'home' && !isAdminRoute && (
        <div 
          ref={orbRef}
          className="fixed top-1/2 left-1/2 w-[600px] h-[600px] rounded-full filter blur-[150px] mix-blend-screen pointer-events-none z-0"
          style={{
            backgroundColor: 'rgba(34, 197, 94, 0.10)',
            transform: 'translate(-50%, -50%)',
            opacity: 0.10
          }}
        />
      )}

      {/* Desktop-only subtle cursor follower */}
      {currentTab === 'home' && !isAdminRoute && (
        <div 
          ref={cursorGlowRef}
          className="fixed top-0 left-0 w-80 h-80 bg-[#22C55E]/5 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 filter blur-[90px] z-50 mix-blend-screen hidden lg:block"
        />
      )}

      <Navbar
        isAuthenticated={isAuthenticated}
        userData={userData}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
        activeSection={activeSection}
      />

      <main className="flex-grow">
        {renderActiveView()}
      </main>

      <Footer 
        isAuthenticated={isAuthenticated}
        setCurrentTab={setCurrentTab} 
        onLogout={handleLogout}
        onNavigateTo={(targetPath) => navigateTo(targetPath)}
      />

      <AuthModal
        isOpen={authModal.isOpen}
        initialType={authModal.type}
        message={authModal.message}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toast.isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.2 } }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#111111] border border-[#22C55E]/40 px-5 py-4 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.2)]"
          >
            <div className={`w-2.5 h-2.5 rounded-full ${
              toast.type === 'success' ? 'bg-[#22C55E]' : toast.type === 'error' ? 'bg-red-500' : 'bg-blue-400'
            }`} />
            <span className="font-sans text-xs uppercase tracking-wider text-white font-bold">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Confirmation Modal */}
      <AnimatePresence>
        {confirmModal.isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="bg-[#111111] border border-[#22C55E]/30 p-8 max-w-sm w-full text-left rounded-2xl shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-serif text-xl font-bold text-white mb-3">{confirmModal.title}</h3>
              <p className="font-sans text-sm text-muted-text mb-6 leading-relaxed">{confirmModal.message}</p>
              <div className="flex gap-4">
                <button
                  onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })}
                  className="flex-grow py-3 text-xs uppercase tracking-widest font-bold cursor-pointer rounded-xl border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmModal.onConfirm}
                  className="flex-grow py-3 text-xs uppercase tracking-widest font-bold cursor-pointer rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-black shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-30 w-12 h-12 rounded-full bg-[#111111] border border-[#22C55E]/30 text-[#22C55E] flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.2)] transition-all duration-300 hover:scale-110 hover:bg-[#22C55E] hover:text-black cursor-pointer select-none outline-none"
        >
          <span className="text-xl font-bold leading-none">↑</span>
        </button>
      )}
    </div>
  );
}

export default App;
