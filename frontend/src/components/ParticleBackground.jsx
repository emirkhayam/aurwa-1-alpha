import { useEffect, useRef } from 'react';

export default function ParticleBackground({ count = 20 }) {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const particles = [];
        const container = containerRef.current;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            const size = Math.random() * 40 + 10;
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const delay = Math.random() * 20;
            const duration = Math.random() * 10 + 15;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${x}%`;
            particle.style.top = `${y}%`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;

            container.appendChild(particle);
            particles.push(particle);
        }

        return () => {
            particles.forEach(particle => {
                if (container.contains(particle)) {
                    container.removeChild(particle);
                }
            });
        };
    }, [count]);

    return <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none" />;
}
