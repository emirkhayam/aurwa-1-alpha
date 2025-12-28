import { useState, useEffect, memo } from 'react';
import { ArrowUp } from 'lucide-react';
import { rafThrottle } from '../utils/throttle';

function BackToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const checkVisibility = () => {
            setIsVisible(window.scrollY > 400);
        };

        const handleScroll = rafThrottle(checkVisibility);

        window.addEventListener('scroll', handleScroll, { passive: true });
        checkVisibility();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`back-to-top ${isVisible ? 'visible' : ''}`}
            aria-label="Back to top"
        >
            <ArrowUp className="w-5 h-5" />
        </button>
    );
}

export default memo(BackToTop);
