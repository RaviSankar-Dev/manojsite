import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const ParticleBackground = () => {
    const particles = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
        id: i,
        size: Math.random() * 10 + 5,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 5
    })), []);

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            <div className="absolute inset-0 bg-animated-gradient opacity-30 dark:opacity-10" />
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute bg-primary-400/20 dark:bg-primary-500/10 rounded-full blur-xl"
                    style={{
                        width: p.size,
                        height: p.size,
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                    }}
                    animate={{
                        y: [0, -100, 0],
                        x: [0, 50, 0],
                        opacity: [0.2, 0.5, 0.2],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay,
                        ease: "linear"
                    }}
                />
            ))}
        </div>
    );
};

export default ParticleBackground;
