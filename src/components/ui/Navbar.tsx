import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'skills', label: 'Skills' },
    { id: 'works', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
];

export const Navbar: React.FC = () => {
    const [activeId, setActiveId] = useState<string>('hero');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Simple scrollspy
            const sections = navItems.map(item => document.getElementById(item.id === 'hero' ? 'root' : item.id)); // Assuming top is hero

            let current = '';
            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (section) {
                    const rect = section.getBoundingClientRect();
                    // If the top of the section is above the middle of the screen
                    if (rect.top <= window.innerHeight / 2) {
                        current = navItems[i].id;
                        break;
                    }
                }
            }
            if (current) {
                setActiveId(current);
            } else {
                setActiveId('hero');
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string, e: React.MouseEvent) => {
        e.preventDefault();

        if (id === 'hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${scrolled ? 'py-2 px-4 rounded-full bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg' : 'py-3 px-6 rounded-full bg-transparent'
                }`}
        >
            <ul className="flex items-center gap-1 sm:gap-2">
                {navItems.map((item) => (
                    <li key={item.id}>
                        <a
                            href={`#${item.id}`}
                            onClick={(e) => scrollToSection(item.id, e)}
                            className={`relative px-4 py-2 text-sm font-inter font-medium rounded-full transition-colors ${activeId === item.id
                                    ? 'text-white'
                                    : 'text-neutral-500 hover:text-black dark:text-gray-400 dark:hover:text-white'
                                }`}
                        >
                            {activeId === item.id && (
                                <motion.div
                                    layoutId="navbar-indicator"
                                    className="absolute inset-0 bg-black dark:bg-white/20 rounded-full -z-10"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{item.label}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </motion.nav>
    );
};
