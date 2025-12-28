import { useState } from 'react';
import { Eye, EyeOff, Lock, Mail, ArrowRight, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function LoginPage() {
    const { t } = useTranslation();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate login delay
        setTimeout(() => setIsLoading(false), 2000);
    };

    return (
        <section className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center relative overflow-hidden">

            <div className="w-full max-w-md relative z-10">
                <div className="glass-card p-8 md:p-10 rounded-3xl border border-white/20 shadow-2xl">
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1A237E] to-[#00BCD4] mb-6 shadow-lg shadow-cyan-500/20">
                            <User className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{t('login.title')}</h1>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">{t('login.subtitle')}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Email</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-[#00BCD4] transition-colors" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-[#00BCD4]/50 focus:border-[#00BCD4] transition-all outline-none"
                                    placeholder="name@company.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('login.password')}</label>
                                <a href="#" className="text-xs text-[#00BCD4] hover:text-[#4DD0E1] transition-colors">{t('login.forgot')}</a>
                            </div>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-[#00BCD4] transition-colors" />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    className="w-full pl-11 pr-12 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-[#00BCD4]/50 focus:border-[#00BCD4] transition-all outline-none"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 rounded-xl bg-gradient-to-r from-[#1A237E] to-[#00BCD4] text-white font-semibold text-sm hover:shadow-lg hover:shadow-cyan-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    {t('login.submit')}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            {t('login.no_account')}{' '}
                            <Link to="/services#membership" className="font-medium text-[#00BCD4] hover:text-[#4DD0E1] transition-colors">
                                {t('login.register')}
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Admin/User Hint Text */}
                <p className="text-center mt-6 text-xs text-slate-400 dark:text-slate-500 max-w-xs mx-auto mb-8">
                    {t('login.hint')}
                </p>

                {/* Dev Tools */}
                <div className="border-t border-slate-200 dark:border-white/10 pt-6">
                    <p className="text-center text-[10px] text-slate-400 font-mono mb-3 uppercase tracking-widest">{t('login.dev_tools')}</p>
                    <div className="grid grid-cols-2 gap-3">
                        <Link to="/dashboard/member" className="py-2 rounded-lg border border-slate-200 dark:border-white/10 text-center text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                            Member
                        </Link>
                        <Link to="/dashboard/admin" className="py-2 rounded-lg border border-red-200 dark:border-red-500/20 text-center text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                            Admin
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
