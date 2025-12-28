export default function SectionDivider({ variant = 'wave' }) {
    if (variant === 'wave') {
        return (
            <div className="relative w-full h-16 overflow-hidden">
                <svg
                    className="absolute bottom-0 w-full h-full"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
                        className="fill-slate-50 dark:fill-white/5"
                    />
                </svg>
            </div>
        );
    }

    if (variant === 'dots') {
        return (
            <div className="flex items-center justify-center gap-2 py-8">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#1A237E] to-[#00BCD4]"></div>
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#1A237E] to-[#00BCD4] opacity-60"></div>
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#1A237E] to-[#00BCD4] opacity-30"></div>
            </div>
        );
    }

    if (variant === 'gradient') {
        return (
            <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent my-8"></div>
        );
    }

    if (variant === 'zigzag') {
        return (
            <div className="relative w-full h-12 overflow-hidden">
                <svg
                    className="absolute bottom-0 w-full h-full"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 60"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,0 L100,60 L200,0 L300,60 L400,0 L500,60 L600,0 L700,60 L800,0 L900,60 L1000,0 L1100,60 L1200,0 L1200,60 L0,60 Z"
                        className="fill-slate-50 dark:fill-white/5"
                    />
                </svg>
            </div>
        );
    }

    return null;
}
