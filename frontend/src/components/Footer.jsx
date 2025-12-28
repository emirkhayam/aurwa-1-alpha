import { Facebook, Twitter, Linkedin, Github } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#050810] py-12 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex text-sm font-bold text-white tracking-tighter bg-gradient-to-br from-[#1A237E] to-[#00BCD4] w-8 h-8 rounded shadow-[0_0_15px_rgba(0,188,212,0.3)] items-center justify-center">
                                A
                            </div>
                            <span className="font-bold text-slate-900 dark:text-white">АУРВА</span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                            {t('footer.desc')}
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 hover:bg-[#00BCD4] hover:text-white transition-colors">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 hover:bg-[#00BCD4] hover:text-white transition-colors">
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 hover:bg-[#00BCD4] hover:text-white transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">{t('footer.links')}</h4>
                        <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                            <li><a href="#about" className="hover:text-[#00BCD4] transition-colors">{t('navbar.about')}</a></li>
                            <li><a href="#services" className="hover:text-[#00BCD4] transition-colors">{t('navbar.services')}</a></li>
                            <li><a href="#news" className="hover:text-[#00BCD4] transition-colors">{t('navbar.news')}</a></li>
                            <li><a href="#contacts" className="hover:text-[#00BCD4] transition-colors">{t('navbar.contacts')}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">{t('about.list1')} (Shortened)</h4>
                        <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                            <li><a href="#" className="hover:text-[#00BCD4] transition-colors">NBKR</a></li>
                            <li><a href="#" className="hover:text-[#00BCD4] transition-colors">FSA</a></li>
                            <li><a href="#" className="hover:text-[#00BCD4] transition-colors">Ministry of Economy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">{t('contact.title')}</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{t('contact.address')}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">info@aurwa.kg</p>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t('footer.rights')}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        {t('footer.dev')} <span className="font-bold text-slate-700 dark:text-white">Unicorn Studio</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
