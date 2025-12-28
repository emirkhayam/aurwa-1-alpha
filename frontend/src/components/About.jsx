import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useParallax } from '../hooks/useParallax';

export default function About() {
    const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.2 });
    const [contentRef, contentVisible] = useScrollAnimation({ threshold: 0.1 });
    const parallaxOffset = useParallax(0.3);

    return (
        <section id="about" className="py-24 border-y border-slate-200 dark:border-white/5 relative bg-white/40 dark:bg-[#050810]/40 backdrop-blur-sm transition-colors" role="region" aria-label="О ассоциации">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div ref={contentRef} className={`space-y-6 fade-in-left ${contentVisible ? 'visible' : ''}`}>
                        <h2 ref={titleRef} className={`text-3xl md:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight text-reveal ${titleVisible ? 'visible' : ''}`}>
                            <span className="text-reveal-inner">Единый голос</span> <br />
                            <span className="text-reveal-inner text-slate-400 dark:text-slate-500" style={{ transitionDelay: '0.1s' }}>профессионалов рынка</span>
                        </h2>
                        <div className="space-y-4 text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                            <p>
                                Ассоциация (АУРВА) — это первая профессиональная организация в КР, объединяющая лицензированных операторов, майнинговые компании и блокчейн-разработчиков.
                            </p>
                            <p>
                                С принятием закона "О виртуальных активах" и запуском государственной криптобиржи, мы обеспечиваем диалог между бизнесом и регулятором, помогая внедрять международные стандарты AML/KYC.
                            </p>
                        </div>
                        <ul className="space-y-3 pt-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-slate-900 dark:text-white" />
                                <span className="text-sm text-slate-600 dark:text-slate-300">Взаимодействие с Нацбанком и Госфиннадзором</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-slate-900 dark:text-white" />
                                <span className="text-sm text-slate-600 dark:text-slate-300">Разработка стандартов саморегулирования</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-slate-900 dark:text-white" />
                                <span className="text-sm text-slate-600 dark:text-slate-300">Внедрение цифровых госуслуг на блокчейне</span>
                            </li>
                        </ul>
                    </div>

                    {/* Visual abstraction with Parallax */}
                    <div
                        className="relative h-[400px] glass-enhanced rounded-2xl p-8 flex flex-col justify-between overflow-hidden group reveal-scale fade-in-right"
                        style={{
                            transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)`,
                        }}
                    >
                        {/* Blob (Dark/Light adjusted) with Parallax */}
                        <div
                            className="absolute top-0 right-0 w-64 h-64 bg-cyan-200/40 dark:bg-[#1A237E] rounded-full filter blur-[80px] opacity-40 dark:opacity-20 group-hover:opacity-60 dark:group-hover:opacity-40 transition-opacity parallax-layer"
                            style={{
                                transform: `translate(${parallaxOffset.x * 0.5}px, ${parallaxOffset.y * 0.5}px)`,
                            }}
                        ></div>

                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-white/10 flex items-center justify-center mb-6 border border-slate-200 dark:border-white/20 backdrop-blur-md shimmer">
                                <ShieldCheck className="w-6 h-6 text-cyan-600 dark:text-white" />
                            </div>
                            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">Compliance First</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">Мы создаем среду, где прозрачность является главным активом бизнеса.</p>
                        </div>

                        <div className="relative z-10 grid grid-cols-2 gap-4">
                            <div className="neuro p-4 cursor-pointer">
                                <p className="text-[#FFC107] text-xl font-medium">AML/KYC</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Стандарты</p>
                            </div>
                            <div className="neuro p-4 cursor-pointer">
                                <p className="text-[#00BCD4] text-xl font-medium">24/7</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Поддержка</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
