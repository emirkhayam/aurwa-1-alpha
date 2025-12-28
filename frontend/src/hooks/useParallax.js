import { useState, useEffect, useRef } from 'react';
import { rafThrottle } from '../utils/throttle';

export function useParallax(speed = 0.5) {
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const rafIdRef = useRef(null);

    useEffect(() => {
        const handleScroll = rafThrottle(() => {
            const scrollY = window.scrollY;
            setOffset({
                x: 0,
                y: scrollY * speed
            });
        });

        const handleMouseMove = rafThrottle((e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 50 * speed;
            const y = (e.clientY / window.innerHeight - 0.5) * 50 * speed;
            setOffset({ x, y });
        });

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('mousemove', handleMouseMove, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
            if (rafIdRef.current) {
                cancelAnimationFrame(rafIdRef.current);
            }
        };
    }, [speed]);

    return offset;
}
