import { useEffect, useRef, useState } from 'react';

// Shared IntersectionObserver instances for better performance
const observerCache = new Map();

function getObserver(options) {
    const key = JSON.stringify(options);
    if (!observerCache.has(key)) {
        const callbacks = new Map();
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const callback = callbacks.get(entry.target);
                    if (callback) {
                        callback(entry);
                    }
                });
            },
            options
        );

        observerCache.set(key, { observer, callbacks });
    }
    return observerCache.get(key);
}

export function useImageReveal(options = {}) {
    const { threshold = 0.3 } = options;
    const ref = useRef(null);
    const [isRevealed, setIsRevealed] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const { observer, callbacks } = getObserver({ threshold });

        const callback = (entry) => {
            if (entry.isIntersecting && !isRevealed) {
                setIsRevealed(true);
                observer.unobserve(element);
                callbacks.delete(element);
            }
        };

        callbacks.set(element, callback);
        observer.observe(element);

        return () => {
            if (element) {
                observer.unobserve(element);
                callbacks.delete(element);
            }
        };
    }, [threshold, isRevealed]);

    return [ref, isRevealed];
}
