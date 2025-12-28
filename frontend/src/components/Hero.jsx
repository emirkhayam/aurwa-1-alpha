import { useState, useEffect } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useCountUp } from '../hooks/useCountUp';
import { useTypedText } from '../hooks/useTypedText';
import { useRipple } from '../hooks/useRipple';
import ParticleBackground from './ParticleBackground';

export default function Hero() {
    const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });
    const { ripples, addRipple } = useRipple();
    const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });

    // Typed text effect
    const typedText = useTypedText(
        ['крипто-индустрии', 'блокчейн-технологий', 'цифровой экономики'],
        { typeSpeed: 80, deleteSpeed: 50, delayBetweenTexts: 3000 }
    );

    // Counter animations (triggered when visible)
    const membersCount = useCountUp(40, { enabled: isVisible, suffix: '+' });
    const specialistsCount = useCountUp(200, { enabled: isVisible, suffix: '+' });

    // Parallax effect on mouse move
    useEffect(() => {
        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            setParallaxOffset({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <>
            <section ref={ref} className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
                {/* Particle Background with Parallax */}
                <div
                    className="parallax absolute inset-0"
                    style={{
                        transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)`
                    }}
                >
                    <ParticleBackground count={15} />
                </div>

                {/* Animated Gradient Background */}
                <div className="absolute inset-0 animated-gradient opacity-10 dark:opacity-5"></div>

                <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10 w-full">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-[#00BCD4] text-xs font-medium tracking-wide backdrop-blur-sm fade-in-up ${isVisible ? 'visible' : ''}`}>
                        <Sparkles className="w-4 h-4" />
                        Оборот рынка КР: 587 млрд сомов
                    </div>

                    <h1 className={`text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.1] drop-shadow-sm dark:drop-shadow-2xl fade-in-up ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
                        Формируем будущее <br />
                        <span className="text-gradient-cyan">
                            {typedText}
                            <span className="typed-cursor"></span>
                        </span> Кыргызстана
                    </h1>

                    <p className={`text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-light fade-in-up ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
                        Объединяем лидеров рынка виртуальных активов для создания безопасной, прозрачной и инновационной экосистемы. Обучение, комплаенс и защита интересов.
                    </p>

                    <div className={`flex flex-col sm:flex-row gap-4 pt-4 items-center justify-center fade-in-up ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
                        <a
                            href="#membership"
                            className="shiny-cta group ripple-container"
                            onClick={addRipple}
                        >
                            <span className="relative z-10">Стать членом</span>
                            <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-0.5" />
                            {ripples.map(ripple => (
                                <span
                                    key={ripple.id}
                                    className="ripple"
                                    style={{
                                        left: ripple.x,
                                        top: ripple.y,
                                        width: ripple.size,
                                        height: ripple.size
                                    }}
                                />
                            ))}
                        </a>

                        <a href="#services" className="btn-secondary-glass">
                            Наши услуги
                        </a>
                    </div>

                    {/* Stats Grid */}
                    <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 md:pt-24 border-t border-slate-200 dark:border-white/10 mt-16 backdrop-blur-[2px] fade-in-up ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.4s' }}>
                        <div className="stagger-1">
                            <p className="text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">{membersCount}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Членов Ассоциации</p>
                        </div>
                        <div className="stagger-2">
                            <p className="text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">{specialistsCount}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Обученных специалистов</p>
                        </div>
                        <div className="stagger-3">
                            <p className="text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">100%</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Легальный статус</p>
                        </div>
                        <div className="stagger-4">
                            <p className="text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">USDKG</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Национальный стейблкоин</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
