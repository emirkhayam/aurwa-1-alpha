import { useState, useEffect, memo } from 'react';
import { rafThrottle } from '../utils/throttle';

function ScrollProgress() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const updateProgress = () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.scrollY;

            const totalScroll = documentHeight - windowHeight;
            const progress = (scrollTop / totalScroll) * 100;

            setScrollProgress(Math.min(progress, 100));
        };

        const handleScroll = rafThrottle(updateProgress);

        window.addEventListener('scroll', handleScroll, { passive: true });
        updateProgress(); // Initial calculation

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            className="progress-bar"
            style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
    );
}

export default memo(ScrollProgress);
