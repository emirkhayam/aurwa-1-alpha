import { Check } from 'lucide-react';

export default function Membership() {
    return (
        <section id="membership" className="py-24 bg-slate-100/50 dark:bg-[#0A0E17]/60 backdrop-blur-md relative border-y border-slate-200 dark:border-white/5 transition-colors">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight mb-4">Станьте частью Ассоциации</h2>
                    <p className="text-slate-600 dark:text-slate-400 font-light">Выберите подходящий формат участия для развития вашего бизнеса.</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Tier 1 */}
                    <div className="glass-card p-8 rounded-2xl flex flex-col">
                        <div className="mb-6">
                            <h3 className="text-lg font-medium text-slate-900 dark:text-white">Индивидуальное</h3>
                            <div className="mt-4 flex items-baseline gap-1">
                                <span className="text-3xl font-semibold text-slate-900 dark:text-white">$500</span>
                                <span className="text-sm text-slate-500">/ год</span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">Для экспертов, юристов и консультантов.</p>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1">
                            {['Доступ к базе знаний', 'Участие в митапах', 'Рассылка новостей'].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 font-light">
                                    <Check className="w-4 h-4 text-slate-800 dark:text-white" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-3 rounded-lg border border-slate-300 dark:border-white/10 text-slate-700 dark:text-white text-sm hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">Подать заявку</button>
                    </div>

                    {/* Tier 2 (Featured) */}
                    <div className="glass-card p-8 rounded-2xl flex flex-col border-[#FFC107]/30 bg-[#FFC107]/5 relative">
                        <div className="absolute top-0 right-0 px-3 py-1 bg-[#FFC107] text-[#050810] text-[10px] font-bold uppercase tracking-wider rounded-bl-lg">
                            Популярное
                        </div>
                        <div className="mb-6">
                            <h3 className="text-lg font-medium text-slate-900 dark:text-white text-gradient-gold">Корпоративное</h3>
                            <div className="mt-4 flex items-baseline gap-1">
                                <span className="text-3xl font-semibold text-slate-900 dark:text-white">$5,000</span>
                                <span className="text-sm text-slate-500">/ год</span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">Для криптобирж, обменников и майнеров.</p>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1">
                            {['Право голоса в Ассоциации', 'Прямой диалог с регулятором', 'Скидки на обучение до 50%'].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-slate-800 dark:text-white font-light">
                                    <Check className="w-4 h-4 text-slate-900 dark:text-white" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-3 rounded-lg bg-[#FFC107] text-[#050810] font-medium text-sm hover:bg-[#FFD54F] transition-colors shadow-lg shadow-[#FFC107]/20">Стать партнером</button>
                    </div>

                    {/* Tier 3 */}
                    <div className="glass-card p-8 rounded-2xl flex flex-col">
                        <div className="mb-6">
                            <h3 className="text-lg font-medium text-slate-900 dark:text-white">Ассоциированное</h3>
                            <div className="mt-4 flex items-baseline gap-1">
                                <span className="text-3xl font-semibold text-slate-900 dark:text-white">$2,000</span>
                                <span className="text-sm text-slate-500">/ год</span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">Для стартапов и смежных индустрий.</p>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1">
                            {['Участие в рабочих группах', 'Консультации по лицензированию', 'Доступ к аналитике рынка'].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 font-light">
                                    <Check className="w-4 h-4 text-slate-800 dark:text-white" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-3 rounded-lg border border-slate-300 dark:border-white/10 text-slate-700 dark:text-white text-sm hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">Подать заявку</button>
                    </div>
                </div>
            </div>
        </section>
    );
}
