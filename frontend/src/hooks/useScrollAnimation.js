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

export function useScrollAnimation(options = {}) {
    const {
        threshold = 0.1,
        triggerOnce = true,
        rootMargin = '0px'
    } = options;

    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const { observer, callbacks } = getObserver({ threshold, rootMargin });

        const callback = (entry) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                if (triggerOnce) {
                    observer.unobserve(element);
                    callbacks.delete(element);
                }
            } else if (!triggerOnce) {
                setIsVisible(false);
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
    }, [threshold, triggerOnce, rootMargin]);

    return [ref, isVisible];
}
