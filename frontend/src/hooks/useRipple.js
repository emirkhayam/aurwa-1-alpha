import { useState, useCallback } from 'react';

export function useRipple() {
    const [ripples, setRipples] = useState([]);

    const addRipple = useCallback((event) => {
        const rippleContainer = event.currentTarget.getBoundingClientRect();
        const size = Math.max(rippleContainer.width, rippleContainer.height);
        const x = event.clientX - rippleContainer.left - size / 2;
        const y = event.clientY - rippleContainer.top - size / 2;

        const newRipple = {
            x,
            y,
            size,
            id: Date.now()
        };

        setRipples((prev) => [...prev, newRipple]);

        setTimeout(() => {
            setRipples((prev) => prev.filter((ripple) => ripple.id !== newRipple.id));
        }, 600);
    }, []);

    return { ripples, addRipple };
}
