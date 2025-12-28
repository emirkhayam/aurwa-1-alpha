import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter(x => x);

    const breadcrumbNameMap = {
        'services': 'Услуги',
        'news': 'Новости',
        'contacts': 'Контакты',
        'login': 'Вход',
        'dashboard': 'Панель',
        'member': 'Участник',
        'admin': 'Администратор'
    };

    if (pathnames.length === 0) return null;

    return (
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2 text-sm">
            <Link
                to="/"
                className="flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
                <Home className="w-4 h-4" />
                <span>Главная</span>
            </Link>

            {pathnames.map((value, index) => {
                const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                const isLast = index === pathnames.length - 1;

                return (
                    <div key={to} className="flex items-center gap-2">
                        <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-600" />
                        {isLast ? (
                            <span className="text-slate-900 dark:text-white font-medium">
                                {breadcrumbNameMap[value] || value}
                            </span>
                        ) : (
                            <Link
                                to={to}
                                className="text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                            >
                                {breadcrumbNameMap[value] || value}
                            </Link>
                        )}
                    </div>
                );
            })}
        </nav>
    );
}
