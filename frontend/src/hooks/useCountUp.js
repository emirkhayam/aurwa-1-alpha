import { useEffect, useState } from 'react';

export function useCountUp(end, options = {}) {
    const {
        start = 0,
        duration = 2000,
        enabled = true,
        decimals = 0,
        suffix = '',
        prefix = ''
    } = options;

    const [count, setCount] = useState(start);

    useEffect(() => {
        if (!enabled) return;

        let startTime;
        let animationFrame;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            // Easing function (easeOutExpo)
            const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            const currentCount = start + (end - start) * easeOutExpo;
            setCount(currentCount);

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
        };
    }, [start, end, duration, enabled]);

    const displayValue = prefix + count.toFixed(decimals) + suffix;

    return displayValue;
}
