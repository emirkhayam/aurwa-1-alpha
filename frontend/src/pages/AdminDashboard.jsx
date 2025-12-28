import { Shield, Users, FileText, Settings, LogOut, LayoutDashboard, Bell, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
    return (
        <section className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-[280px_1fr] gap-8">
                {/* Sidebar */}
                <aside className="space-y-6">
                    <div className="glass-card p-6 rounded-2xl flex items-center gap-4 border-red-500/20 bg-red-500/5">
                        <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 font-bold shadow-lg border border-red-500/20 shrink-0">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div className="overflow-hidden">
                            <h2 className="font-bold text-slate-900 dark:text-white truncate">Admin</h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Superuser</p>
                        </div>
                    </div>

                    <div className="glass-card p-4 rounded-2xl">
                        <nav className="space-y-2">
                            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white font-medium transition-colors">
                                <LayoutDashboard className="w-5 h-5" />
                                Обзор
                            </a>
                            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
                                <Users className="w-5 h-5" />
                                Участники
                            </a>
                            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
                                <FileText className="w-5 h-5" />
                                Заявки
                            </a>
                            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
                                <Bell className="w-5 h-5" />
                                Уведомления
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
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Панель администратора</h1>
                            <p className="text-slate-500 dark:text-slate-400">Управление ассоциацией</p>
                        </div>
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Поиск..."
                                className="pl-10 pr-4 py-2 rounded-lg bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#00BCD4]/50"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div className="glass-card p-4 rounded-xl text-center hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
                            <div className="mx-auto w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-2">
                                <Users className="w-5 h-5" />
                            </div>
                            <div className="text-2xl font-bold text-slate-900 dark:text-white">128</div>
                            <div className="text-xs text-slate-500">Участников</div>
                        </div>
                        <div className="glass-card p-4 rounded-xl text-center hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
                            <div className="mx-auto w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 mb-2">
                                <FileText className="w-5 h-5" />
                            </div>
                            <div className="text-2xl font-bold text-slate-900 dark:text-white">15</div>
                            <div className="text-xs text-slate-500">Заявок</div>
                        </div>
                        <div className="glass-card p-4 rounded-xl text-center hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer opacity-50">
                            <div className="mx-auto w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500 mb-2">
                                <Settings className="w-5 h-5" />
                            </div>
                            <div className="text-xs text-slate-500 mt-2">API Keys</div>
                        </div>
                        <div className="glass-card p-4 rounded-xl text-center hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer text-red-500/80">
                            <div className="mx-auto w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-2">
                                <Bell className="w-5 h-5" />
                            </div>
                            <div className="text-2xl font-bold text-slate-900 dark:text-white">3</div>
                            <div className="text-xs text-slate-500">Алерты</div>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-2xl">
                        <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-4">Последние заявки</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                                <thead className="text-xs uppercase text-slate-400 border-b border-slate-200 dark:border-white/5">
                                    <tr>
                                        <th className="px-4 py-3">Имя / Компания</th>
                                        <th className="px-4 py-3">Тип</th>
                                        <th className="px-4 py-3">Дата</th>
                                        <th className="px-4 py-3">Статус</th>
                                        <th className="px-4 py-3">Действие</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">OOO "КриптоТех"</td>
                                        <td className="px-4 py-3">Корпоративное</td>
                                        <td className="px-4 py-3">24.12.2025</td>
                                        <td className="px-4 py-3"><span className="px-2 py-1 rounded bg-yellow-500/10 text-yellow-500 text-xs">Ожидает</span></td>
                                        <td className="px-4 py-3"><button className="text-blue-500 hover:underline">Проверить</button></td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">Иванов А.С.</td>
                                        <td className="px-4 py-3">Индивидуальное</td>
                                        <td className="px-4 py-3">23.12.2025</td>
                                        <td className="px-4 py-3"><span className="px-2 py-1 rounded bg-green-500/10 text-green-500 text-xs">Одобрено</span></td>
                                        <td className="px-4 py-3"><button className="text-slate-400 cursor-not-allowed">Архив</button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        </section>
    );
}
