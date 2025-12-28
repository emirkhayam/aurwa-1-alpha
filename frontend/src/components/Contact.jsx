import { Mail, MapPin, Phone, Send, Clock, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Contact({ isFullPage = false }) {
    const { t } = useTranslation();

    return (
        <section id="contacts" className={`${isFullPage ? 'pt-32' : 'py-20'} px-6 bg-white dark:bg-[#050810] relative overflow-hidden`}>
            {/* Background Map Decoration */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8">{t('contact.title')}</h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">Адрес</h3>
                                    <p className="text-slate-600 dark:text-slate-400">{t('contact.address')}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">Email</h3>
                                    <p className="text-slate-600 dark:text-slate-400">info@aurwa.kg</p>
                                    <p className="text-slate-600 dark:text-slate-400">partnership@aurwa.kg</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">Телефон</h3>
                                    <p className="text-slate-600 dark:text-slate-400">+996 (555) 12-34-56</p>
                                </div>
                            </div>

                            {/* Working Hours - Only on Full Page */}
                            {isFullPage && (
                                <div className="flex items-start gap-4 pt-6 border-t border-slate-100 dark:border-white/5 mt-6 animate-fade-in">
                                    <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 dark:text-white mb-2">{t('contact.working_hours')}</h3>
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                                <span>{t('contact.weekdays')}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-500">
                                                <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                                                <span>{t('contact.weekends')}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="glass-card p-8 rounded-3xl border border-slate-200 dark:border-white/10">
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Имя</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-[#00BCD4]/50 focus:border-[#00BCD4] transition-all outline-none"
                                        placeholder="Азамат"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Email</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-[#00BCD4]/50 focus:border-[#00BCD4] transition-all outline-none"
                                        placeholder={t('contact.email_placeholder')}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Сообщение</label>
                                <textarea
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-[#00BCD4]/50 focus:border-[#00BCD4] transition-all outline-none resize-none"
                                    placeholder={t('contact.message_placeholder')}
                                ></textarea>
                            </div>

                            <div className="flex items-center gap-3">
                                <label className="flex items-center cursor-pointer gap-3">
                                    <input type="checkbox" className="custom-checkbox" />
                                    <span className="text-xs text-slate-500 dark:text-slate-400">Я согласен на обработку персональных данных</span>
                                </label>
                            </div>

                            <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-[#1A237E] to-[#00BCD4] text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
                                <Send className="w-4 h-4" />
                                Отправить
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
