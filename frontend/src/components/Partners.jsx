import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Tooltip from './Tooltip';
import {
    Bitcoin, Boxes, Wallet, Landmark, Activity, Hexagon, ShieldCheck, Zap,
    ChevronDown, ChevronUp, Globe, Server, Database, Cloud, Cpu, Lock, Key,
    Award, Briefcase, Building, BarChart, PieChart, TrendingUp, DollarSign,
    CreditCard, Banknote, Coins, Gem, Lightbulb, Rocket, Anchor, Disc,
    Layers, Link, Network, Share2, Signal, Terminal, Wifi, Fingerprint
} from 'lucide-react';

export default function Partners() {
    const { t } = useTranslation();
    const [isExpanded, setIsExpanded] = useState(false);

    const partners = [
        { name: "BitExchange", icon: Bitcoin, color: "text-orange-500", desc: "Криптовалютная биржа" },
        { name: "ChainGuard", icon: ShieldCheck, color: "text-blue-500", desc: "Блокчейн безопасность" },
        { name: "CryptoWallet", icon: Wallet, color: "text-green-500", desc: "Цифровой кошелек" },
        { name: "BlockTech", icon: Boxes, color: "text-purple-500", desc: "Блокчейн решения" },
        { name: "FinanceKG", icon: Landmark, color: "text-cyan-500", desc: "Финансовые услуги" },
        { name: "FastSwap", icon: Zap, color: "text-yellow-500", desc: "Обмен криптовалют" },
        { name: "NetSecure", icon: Hexagon, color: "text-red-500", desc: "Кибербезопасность" },
        { name: "TradeFlow", icon: Activity, color: "text-indigo-500", desc: "Торговая платформа" },
        { name: "GlobalCoin", icon: Globe, color: "text-teal-500", desc: "Международные переводы" },
        { name: "ServerNodes", icon: Server, color: "text-slate-500", desc: "Облачная инфраструктура" },
        { name: "DataChain", icon: Database, color: "text-emerald-500", desc: "Хранение данных" },
        { name: "CloudDefi", icon: Cloud, color: "text-sky-500", desc: "DeFi платформа" },
        { name: "QuantumBit", icon: Cpu, color: "text-violet-500", desc: "Майнинг оборудование" },
        { name: "SecureVault", icon: Lock, color: "text-rose-500", desc: "Холодное хранение" },
        { name: "KeyAccess", icon: Key, color: "text-amber-500", desc: "Управление ключами" },
        { name: "PrimeAward", icon: Award, color: "text-yellow-600", desc: "Сертификация" },
        { name: "LegalBlock", icon: Briefcase, color: "text-stone-500", desc: "Юридические услуги" },
        { name: "CapitalBuild", icon: Building, color: "text-zinc-500", desc: "Инвестиции" },
        { name: "ChartMaster", icon: BarChart, color: "text-blue-600", desc: "Аналитика" },
        { name: "PieFinance", icon: PieChart, color: "text-pink-500", desc: "Финансовый учет" },
        { name: "TrendUp", icon: TrendingUp, color: "text-green-600", desc: "Рыночные прогнозы" },
        { name: "DollarPeg", icon: DollarSign, color: "text-emerald-600", desc: "Стейблкоины" },
        { name: "CardPay", icon: CreditCard, color: "text-indigo-600", desc: "Платежная система" },
        { name: "CashFlow", icon: Banknote, color: "text-lime-500", desc: "Денежные переводы" },
        { name: "CoinMint", icon: Coins, color: "text-yellow-400", desc: "Токенизация" },
        { name: "GemToken", icon: Gem, color: "text-fuchsia-500", desc: "NFT маркетплейс" },
        { name: "IdeaLabs", icon: Lightbulb, color: "text-amber-400", desc: "Блокчейн R&D" },
        { name: "RocketLaunch", icon: Rocket, color: "text-red-600", desc: "Стартап акселератор" },
        { name: "AnchorStable", icon: Anchor, color: "text-cyan-600", desc: "Стабильные активы" },
        { name: "DiscDAO", icon: Disc, color: "text-violet-600", desc: "DAO платформа" },
        { name: "Layer2Sol", icon: Layers, color: "text-orange-600", desc: "Layer 2 решения" },
        { name: "ChainLinker", icon: Link, color: "text-blue-400", desc: "Межсетевые мосты" },
        { name: "NetWorkXP", icon: Network, color: "text-indigo-400", desc: "Сетевые решения" },
        { name: "ShareStake", icon: Share2, color: "text-green-400", desc: "Стейкинг пулы" },
        { name: "SignalTrade", icon: Signal, color: "text-rose-400", desc: "Торговые сигналы" },
        { name: "TerminalX", icon: Terminal, color: "text-slate-600", desc: "Разработка" },
        { name: "WifiNode", icon: Wifi, color: "text-sky-600", desc: "Децентрализованный WiFi" },
        { name: "PrintID", icon: Fingerprint, color: "text-teal-600", desc: "Цифровая идентификация" },
        { name: "AlphaBet", icon: Activity, color: "text-purple-600", desc: "Трейдинг" },
        { name: "OmegaChain", icon: Hexagon, color: "text-red-600", desc: "Смарт-контракты" },
    ];

    return (
        <section className="py-12 border-b border-slate-200 dark:border-white/10 overflow-hidden bg-slate-50/50 dark:bg-white/5 relative">
            <div className="max-w-7xl mx-auto px-6 mb-8 flex flex-col items-center gap-2">
                <div
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-2 cursor-pointer group"
                >
                    <h3 className="text-lg font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors">
                        {t('partners.title')}
                    </h3>
                    <div className="p-1.5 rounded-full bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-slate-400 group-hover:bg-[#00BCD4] group-hover:text-white transition-all">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                </div>
            </div>

            <div className="transition-all duration-500 ease-in-out">
                {isExpanded ? (
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 animate-fade-in-up">
                        {partners.map((partner, index) => (
                            <Tooltip key={index} content={partner.desc || 'Партнер ассоциации'} position="top">
                                <div className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-[#00BCD4] dark:hover:border-[#00BCD4]/50 transition-colors group cursor-pointer">
                                    <partner.icon className={`w-8 h-8 ${partner.color} group-hover:scale-110 transition-transform`} />
                                    <span className="text-sm font-bold font-display text-slate-700 dark:text-slate-300 text-center">
                                        {partner.name}
                                    </span>
                                </div>
                            </Tooltip>
                        ))}
                    </div>
                ) : (
                    <div className="relative">
                        <div className="flex gap-14 whitespace-nowrap animate-infinite-scroll hover:animation-play-state-paused">
                            {/* Infinite scroll mapping - duplicated for smoothness */}
                            {[...partners, ...partners].map((partner, index) => (
                                <div key={index} className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity cursor-default group">
                                    <partner.icon className={`w-8 h-8 ${partner.color} opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all`} />
                                    <span className="text-xl font-bold font-display text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-white transition-colors">
                                        {partner.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                        {/* Gradient Masks */}
                        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-50 dark:from-[#050810] to-transparent z-10 pointer-events-none"></div>
                        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-50 dark:from-[#050810] to-transparent z-10 pointer-events-none"></div>
                    </div>
                )}
            </div>
        </section>
    );
}
