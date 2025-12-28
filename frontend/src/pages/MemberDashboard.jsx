import { CreditCard, FileText, HelpCircle, Settings, LogOut, LayoutDashboard } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MemberDashboard() {
    return (
        <section className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-[280px_1fr] gap-8">
                {/* Sidebar */}
                <aside className="space-y-6">
                    <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1A237E] to-[#00BCD4] flex items-center justify-center text-white font-bold text-xl shadow-lg shrink-0">
                            U
                        </div>
                        <div className="overflow-hidden">
                            <h2 className="font-bold text-slate-900 dark:text-white truncate">Иван И.</h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Участник</p>
                        </div>
                    </div>

                    <div className="glass-card p-4 rounded-2xl">
                        <nav className="space-y-2">
                            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white font-medium transition-colors">
                                <LayoutDashboard className="w-5 h-5" />
                                Главная
                            </a>
                            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
                                <CreditCard className="w-5 h-5" />
                                Моя подписка
                            </a>
                            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
                                <FileText className="w-5 h-5" />
                                Материалы
                            </a>
                            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
                                <HelpCircle className="w-5 h-5" />
                                Поддержка
                            </a>
                            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
                                <Settings className="w-5 h-5" />
                                Настройки
                            </a>
                        </nav>
                        <div className="my-4 border-t border-slate-200 dark:border-white/10"></div>
                        <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                            <LogOut className="w-5 h-5" />
                            Выход
                        </Link>
                    </div>
                </aside>

                {/* Main Content */}
                <main>
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Личный кабинет участника</h1>
                        <p className="text-slate-500 dark:text-slate-400">Добро пожаловать, Иван Иванович</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        <div className="glass-card p-6 rounded-2xl">
                            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">Моя подписка</h3>
                            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">Индивидуальная</div>
                            <p className="text-sm text-green-500 mb-4">Активна до 25.12.2026</p>
                            <button className="w-full py-2 rounded-lg border border-slate-200 dark:border-white/10 text-sm hover:bg-slate-50 dark:hover:bg-white/5 transition-colors text-slate-700 dark:text-white">
                                Продлить
                            </button>
                        </div>

                        <div className="glass-card p-6 rounded-2xl">
                            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">Доступные материалы</h3>
                            <ul className="space-y-3">
                                <li className="flex items-center justify-between text-sm">
                                    <span className="text-slate-600 dark:text-slate-300">Запись вебинара по AML</span>
                                    <a href="#" className="text-[#00BCD4] hover:underline">Смотреть</a>
                                </li>
                                <li className="flex items-center justify-between text-sm">
                                    <span className="text-slate-600 dark:text-slate-300">Шаблоны договоров</span>
                                    <a href="#" className="text-[#00BCD4] hover:underline">Скачать</a>
                                </li>
                            </ul>
                        </div>

                        <div className="glass-card p-6 rounded-2xl">
                            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">Поддержка</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                Персональный менеджер: <br /> Анна Петрова
                            </p>
                            <button className="w-full py-2 rounded-lg bg-[#00BCD4]/10 text-[#00BCD4] text-sm font-medium hover:bg-[#00BCD4]/20 transition-colors">
                                Написать
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </section>
    );
}
