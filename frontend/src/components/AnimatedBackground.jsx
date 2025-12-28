import { memo } from 'react';

function AnimatedBackground() {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-50 pointer-events-none">

            {/* Unicorn Studio (Visible in Dark Mode) */}
            <div className="absolute w-full h-full left-0 top-0 transition-opacity duration-700 opacity-0 dark:opacity-100">
                <div data-us-project="1bY8o6HVTI1oxJxuCJEG" className="w-full h-full"></div>
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-[#050810]/70 backdrop-blur-[1px]"></div>
            </div>

            {/* Light Mode Background (Visible in Light Mode) */}
            <div className="absolute inset-0 bg-slate-50 transition-opacity duration-700 opacity-100 dark:opacity-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-100/40 via-slate-50 to-slate-50"></div>

            {/* Ambient Light Orbs for Light Mode */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-200/20 rounded-full blur-[100px] opacity-100 dark:opacity-0 transition-opacity duration-700"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[100px] opacity-100 dark:opacity-0 transition-opacity duration-700"></div>
        </div>
    );
}

export default memo(AnimatedBackground);
