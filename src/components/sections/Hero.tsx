import React from 'react';
import { motion } from 'framer-motion';
import { TableOfContents } from '../ui/TableOfContents';

export const Hero: React.FC = () => {
    // Simple particle generator
    const particles = Array.from({ length: 100 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
    }));

    return (
        <section className="relative min-h-screen w-full flex flex-col justify-between p-6 md:p-12 overflow-hidden bg-neutral-bg dark:bg-dark-bg border-b-8 border-black dark:border-white">
            {/* Background Particles (Origin Story Concept) */}
            <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-40">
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

            <TableOfContents />

            {/* Main Hero Header based on reference image */}
            <div className="mt-8 md:mt-16 max-w-5xl z-10">
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="border-8 border-black dark:border-white p-6 md:p-12 bg-neutral-bg dark:bg-dark-bg inline-block relative"
                >
                    <div className="absolute top-6 right-6 md:top-12 md:right-12 text-accent font-anton text-2xl md:text-4xl text-right leading-none transform origin-right">
                        .RESUME<br />PRESENTA-<br />TION
                    </div>
                    <h1 className="text-[12vw] md:text-[8vw] font-anton leading-[0.85] tracking-tight uppercase flex flex-col">
                        <span className="flex items-center">
                            <span className="w-4 h-4 md:w-8 md:h-8 bg-black dark:bg-white inline-block mr-4 md:mr-6 mb-2 md:mb-4 relative top-1 md:top-4" />
                            DMITRI
                        </span>
                        <span>PROKOFICH</span>
                        <span className="text-accent underline decoration-8 underline-offset-[12px]">RAZUMIKHIN</span>
                    </h1>

                    <div className="mt-8 pt-6 border-t-4 border-black dark:border-white flex flex-col md:flex-row justify-between gap-6 font-space font-bold uppercase text-sm md:text-base">
                        <div className="flex gap-12">
                            <div className="flex flex-col">
                                <span className="text-xs mb-1 opacity-60">ROLE</span>
                                <span>FULL STACK DEVELOPER</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs mb-1 opacity-60">LOCATION</span>
                                <span>123, STREET, CITY, COUNTRY NAME</span>
                            </div>
                        </div>

                        <div className="flex items-end flex-col">
                            <div className="h-8 w-32 flex gap-[2px]">
                                {/* Barcode decoration */}
                                {Array.from({ length: 25 }).map((_, i) => (
                                    <div key={i} className="h-full bg-black dark:bg-white" style={{ width: Math.random() * 4 + 1 + 'px' }} />
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="self-start md:self-end mt-12 md:mt-0 font-space text-lg md:text-2xl font-bold uppercase max-w-lg z-10"
            >
                <p className="border-l-4 border-accent pl-4">
                    From curious student hacking first apps &rarr; grinding freelance gigs &rarr; mastering full stack &rarr; building scalable MVPs &rarr; future visionary scaling startups.
                </p>
            </motion.div>
        </section>
    );
};
