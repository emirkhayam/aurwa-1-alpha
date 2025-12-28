import { useState, useEffect } from 'react';
import { Menu, Moon, Sun, User, X, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
    const { t, i18n } = useTranslation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        // Initial theme check
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
            setIsDark(true);
        } else {
            document.documentElement.classList.remove('dark');
            setIsDark(false);
        }

        // Scroll detection
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.theme = 'light';
            setIsDark(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.theme = 'dark';
            setIsDark(true);
        }
    };

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        setIsLangMenuOpen(false);
    };

    const currentLang = i18n.language ? i18n.language.toUpperCase().slice(0, 2) : 'RU';

    return (
        <>
            <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass backdrop-blur-xl bg-white/80 dark:bg-[#050810]/80 shadow-lg border-b border-slate-200 dark:border-white/10' : 'glass border-b-0'}`}>
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="flex text-sm font-bold text-white tracking-tighter bg-gradient-to-br from-[#1A237E] to-[#00BCD4] w-8 h-8 rounded shadow-[0_0_15px_rgba(0,188,212,0.3)] items-center justify-center">
                            A
                        </div>
                        <span className="font-semibold tracking-tight text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">АУРВА</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
                        <a href="/#about" className="hover:text-cyan-600 dark:hover:text-white transition-colors">{t('navbar.about')}</a>
                        <Link to="/services" className="hover:text-cyan-600 dark:hover:text-white transition-colors">{t('navbar.services')}</Link>
                        <Link to="/news" className="hover:text-cyan-600 dark:hover:text-white transition-colors">{t('navbar.news')}</Link>
                        <Link to="/contacts" className="hover:text-cyan-600 dark:hover:text-white transition-colors">{t('navbar.contacts')}</Link>
                    </nav>

                    <div className="flex items-center gap-4">
                        {/* Language Switcher */}
                        <div className="relative">
                            <button
                                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors flex items-center gap-1"
                            >
                                <Globe className="w-5 h-5" />
                                <span className="text-xs font-bold">{currentLang}</span>
                            </button>

                            {isLangMenuOpen && (
                                <div className="absolute top-full right-0 mt-2 w-24 bg-white dark:bg-[#050810] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl overflow-hidden backdrop-blur-md">
                                    <button onClick={() => changeLanguage('ru')} className="w-full px-4 py-2 text-sm text-left hover:bg-slate-100 dark:hover:bg-white/10 dark:text-white transition-colors">RU</button>
                                    <button onClick={() => changeLanguage('ky')} className="w-full px-4 py-2 text-sm text-left hover:bg-slate-100 dark:hover:bg-white/10 dark:text-white transition-colors">KG</button>
                                    <button onClick={() => changeLanguage('en')} className="w-full px-4 py-2 text-sm text-left hover:bg-slate-100 dark:hover:bg-white/10 dark:text-white transition-colors">EN</button>
                                </div>
                            )}
                        </div>

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors"
                            aria-label="Toggle Theme"
                        >
                            {isDark ? <Sun className="w-5 h-5 block" /> : <Moon className="w-5 h-5 block" />}
                        </button>

                        <Link to="/login" className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-xs font-medium text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors backdrop-blur-md shadow-sm dark:shadow-none">
                            <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-pulse"></span>
                            {t('navbar.login')}
                        </Link>
                        <button
                            className="md:hidden text-slate-700 dark:text-white"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div id="mobile-menu" className="absolute top-16 left-0 w-full bg-white/95 dark:bg-[#050810]/95 border-b border-slate-200 dark:border-white/10 p-6 flex flex-col gap-4 md:hidden backdrop-blur-xl transition-colors">
                        <a href="/#about" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>{t('navbar.about')}</a>
                        <Link to="/services" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>{t('navbar.services')}</Link>
                        <Link to="/news" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>{t('navbar.news')}</Link>
                        <Link to="/contacts" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>{t('navbar.contacts')}</Link>
                    </div>
                )}
            </header>
        </>
    );
}
