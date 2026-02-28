import React, { useState } from 'react';
import { motion } from 'framer-motion';

const sections = [
    { id: 'experience', number: '01.', label: 'Experience' },
    { id: 'education', number: '02.', label: 'Education' },
    { id: 'skills', number: '03.', label: 'Skills' },
    { id: 'interests', number: '04.', label: 'Interests' },
    { id: 'hobbies', number: '05.', label: 'Hobbies' },
    { id: 'works', number: '06.', label: 'Works' }
];

export const TableOfContents: React.FC = () => {
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute top-8 right-8 md:top-12 md:right-12 z-40 bg-neutral-bg dark:bg-dark-bg border-4 border-black dark:border-white p-6 md:p-8 max-w-[400px]"
        >
            <h2 className="text-4xl md:text-5xl font-anton uppercase mb-6 leading-none">
                .Table Of Con-<br />Tents
            </h2>
            <ul className="grid grid-cols-1 gap-2">
                {sections.map((section) => (
                    <li key={section.id}>
                        <button
                            onClick={() => scrollToSection(section.id)}
                            onMouseEnter={() => setHoveredId(section.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            className="w-full text-left flex items-center group relative overflow-hidden"
                        >
                            <div
                                className={`absolute inset-0 bg-accent transition-transform duration-300 origin-left ${hoveredId === section.id ? 'scale-x-100' : 'scale-x-0'
                                    }`}
                            />
                            <span className={`relative z-10 font-anton text-xl mr-4 transition-colors duration-300 ${hoveredId === section.id ? 'text-white' : 'text-accent'
                                }`}>
                                {section.number}
                            </span>
                            <span className={`relative z-10 font-space font-bold uppercase text-lg transition-colors duration-300 ${hoveredId === section.id ? 'text-white' : ''
                                }`}>
                                {section.label}
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
        </motion.div>
    );
};
