import React from 'react';
import { motion } from 'framer-motion';

export const GlobalParticles: React.FC = () => {
    // Generate particles covering the entire height of the document
    const particles = Array.from({ length: 150 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100, // vw
        y: Math.random() * 100, // relative to the container
    }));

    return (
        <div className="fixed inset-0 pointer-events-none z-0 opacity-30 dark:opacity-50">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                        x: `${p.x}vw`,
                        y: `${p.y}vh`
                    }}
                    transition={{
                        duration: Math.random() * 5 + 3,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 2
                    }}
                    className="absolute w-2 h-2 bg-accent rounded-sm"
                />
            ))}
        </div>
    );
};
