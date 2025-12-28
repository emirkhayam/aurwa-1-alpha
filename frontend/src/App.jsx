import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import NewsPage from './pages/NewsPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import MemberDashboard from './pages/MemberDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import Breadcrumbs from './components/Breadcrumbs';
import SkipToContent from './components/SkipToContent';
import MorphingShapes from './components/MorphingShapes';

function App() {
  // Keyboard navigation detection
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
      }
    };

    const handleMouseDown = () => {
      document.body.classList.remove('keyboard-nav');
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  return (
    <Router>
      <SkipToContent />
      <ScrollProgress />

      {/* Optimized Background Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" style={{ contain: 'layout style paint' }}>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[80px] animate-pulse-slow" style={{ willChange: 'opacity', transform: 'translateZ(0)' }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[80px] animate-pulse-slow delay-1000" style={{ willChange: 'opacity', transform: 'translateZ(0)' }}></div>
        <div className="absolute top-[20%] left-[20%] w-[25%] h-[25%] rounded-full bg-purple-500/10 blur-[60px] animate-pulse-slow delay-2000" style={{ willChange: 'opacity', transform: 'translateZ(0)' }}></div>
      </div>

      <MorphingShapes />

      <div className="min-h-screen bg-slate-50 dark:bg-[#050810] text-slate-900 dark:text-white font-sans transition-colors duration-300">

        <Navbar />
        <Breadcrumbs />

        <main id="main-content" role="main" aria-label="Основной контент">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/contacts" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard/member" element={<MemberDashboard />} />
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        {/* Chat Bot Button with Float & Glow */}
        <div className="fixed bottom-6 right-6 z-50">
          <button
            className="w-14 h-14 rounded-full bg-gradient-to-r from-[#1A237E] to-[#00BCD4] text-white shadow-lg shadow-cyan-500/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all group float glow"
            aria-label="Открыть чат поддержки"
            title="Чат с поддержкой"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle" aria-hidden="true">
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
            <span className="absolute right-0 top-0 w-3 h-3 bg-red-500 rounded-full border-2 border-[#050810] dark:border-[#050810]" aria-label="Новые сообщения"></span>
          </button>
        </div>

        <BackToTop />
      </div>
    </Router>
  );
}

export default App;
