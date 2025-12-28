import { useState, useCallback, useRef } from 'react';
import { GraduationCap, Scale, Network, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { rafThrottle } from '../utils/throttle';

export default function Services() {
    const { t } = useTranslation();
    const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.2 });
    const [cardsRef, cardsVisible] = useScrollAnimation({ threshold: 0.1 });
    const [card3D, setCard3D] = useState({});
    const throttledHandlersRef = useRef({});

    const handleCardMouseMove = useCallback((e, index) => {
        if (!throttledHandlersRef.current[index]) {
            throttledHandlersRef.current[index] = rafThrottle(() => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -10;
                const rotateY = ((x - centerX) / centerX) * 10;

                setCard3D(prev => ({ ...prev, [index]: { rotateX, rotateY } }));
            });
        }
        throttledHandlersRef.current[index](e);
    }, []);

    const handleCardMouseLeave = useCallback((index) => {
        setCard3D(prev => ({ ...prev, [index]: { rotateX: 0, rotateY: 0 } }));
    }, []);

    const services = [
        {
            icon: GraduationCap,
            title: t('services.s1_title'),
            desc: t('services.s1_desc'),
            color: "text-blue-500",
            bg: "bg-blue-500/10"
        },
        {
            icon: Scale,
            title: t('services.s2_title'),
            desc: t('services.s2_desc'),
            color: "text-purple-500",
            bg: "bg-purple-500/10"
        },
        {
            icon: Network,
            title: t('services.s3_title'),
            desc: t('services.s3_desc'),
            color: "text-cyan-500",
            bg: "bg-cyan-500/10"
        }
    ];

    const tiers = [
        {
            name: t('membership.tier1_title'),
            price: t('membership.tier1_price'),
            period: t('membership.tier1_period'),
            description: t('membership.tier1_desc'),
            features: t('membership.tier1_features', { returnObjects: true }), // Requires returnObjects: true in i18n config or here
            highlight: false
        },
        {
            name: t('membership.tier2_title'),
            price: t('membership.tier2_price'),
            period: t('membership.tier2_period'),
            description: t('membership.tier2_desc'),
            features: t('membership.tier2_features', { returnObjects: true }),
            highlight: true,
            tag: t('membership.tier2_tag')
        },
        {
            name: t('membership.tier3_title'),
            price: t('membership.tier3_price'),
            period: t('membership.tier3_period'),
            description: t('membership.tier3_desc'),
            features: t('membership.tier3_features', { returnObjects: true }),
            highlight: false
        }
    ];

    return (
        <section id="services" className="py-20 px-6 bg-slate-50/50 dark:bg-white/5">
            <div className="max-w-7xl mx-auto">
                <div ref={titleRef} className={`text-center mb-16 max-w-2xl mx-auto fade-in-up ${titleVisible ? 'visible' : ''}`}>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">{t('services.title')}</h2>
                    <p className="text-slate-600 dark:text-slate-400">
                        {t('services.subtitle')}
                    </p>
                </div>

                <div ref={cardsRef} className="grid md:grid-cols-3 gap-8">
                    {services.map((service, i) => (
                        <div
                            key={i}
                            className={`glass-card p-8 rounded-2xl group card-3d fade-in-up ${cardsVisible ? 'visible' : ''} stagger-${i + 1}`}
                            onMouseMove={(e) => handleCardMouseMove(e, i)}
                            onMouseLeave={() => handleCardMouseLeave(i)}
                            style={{
                                transform: card3D[i]
                                    ? `perspective(1000px) rotateX(${card3D[i].rotateX}deg) rotateY(${card3D[i].rotateY}deg)`
                                    : 'none',
                                transition: 'transform 0.3s ease-out'
                            }}
                        >
                            <div className={`w-14 h-14 rounded-2xl ${service.bg} ${service.color} flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform`}>
                                <service.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{service.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm mb-6">
                                {service.desc}
                            </p>
                            <a href="#" className={`text-sm font-semibold flex items-center gap-2 ${service.color} opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0`}>
                                {t('services.details')} ➜
                            </a>
                        </div>
                    ))}
                </div>

                {/* Merged Membership Section */}
                <div id="membership" className="mt-32 scroll-mt-24">
                    <div className="text-center mb-16 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">{t('membership.title')}</h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            {t('membership.subtitle')}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {tiers.map((tier, i) => (
                            <div key={i} className={`relative p-8 rounded-2xl border transition-all duration-300 ${tier.highlight ? 'bg-gradient-to-br from-[#1A237E]/90 to-[#00BCD4]/90 text-white shadow-2xl scale-105 border-transparent' : 'glass-card text-slate-900 dark:text-white border-slate-200 dark:border-white/10 hover:border-cyan-500/30'}`}>

                                {tier.highlight && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full bg-[#FFC107] text-[#1A237E] text-xs font-bold uppercase tracking-wider shadow-lg">
                                        {tier.tag}
                                    </div>
                                )}

                                <h3 className={`text-xl font-bold mb-2 ${tier.highlight ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{tier.name}</h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-4xl font-bold">{tier.price}</span>
                                    <span className={`text-sm ${tier.highlight ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'}`}>{tier.period}</span>
                                </div>
                                <p className={`text-sm mb-8 ${tier.highlight ? 'text-white/80' : 'text-slate-600 dark:text-slate-400'}`}>
                                    {tier.description}
                                </p>

                                <ul className="space-y-4 mb-8">
                                    {tier.features.map((feature, fIndex) => (
                                        <li key={fIndex} className="flex items-start gap-3 text-sm">
                                            <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${tier.highlight ? 'bg-white/20' : 'bg-cyan-500/10'}`}>
                                                <Check className={`w-3 h-3 ${tier.highlight ? 'text-white' : 'text-cyan-600 dark:text-cyan-400'}`} />
                                            </div>
                                            <span className={tier.highlight ? 'text-white/90' : 'text-slate-700 dark:text-slate-300'}>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${tier.highlight
                                        ? 'bg-white text-[#1A237E] hover:bg-slate-100'
                                        : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90'
                                    }`}>
                                    {t('membership.apply')}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            {t('contact.title')} <a href="#contacts" className="text-cyan-600 dark:text-cyan-400 font-medium hover:underline">{t('contact.message_placeholder')}</a>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
