import { useState, useEffect } from 'react';

type Theme = 'light' | 'dark' | 'neon';

export function useTheme() {
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window !== 'undefined') {
            return (localStorage.getItem('portfolio-theme') as Theme) || 'light';
        }
        return 'light';
    });

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('theme-dark', 'theme-neon');

        if (theme === 'dark') {
            root.classList.add('theme-dark');
        } else if (theme === 'neon') {
            root.classList.add('theme-neon');
        }

        localStorage.setItem('portfolio-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => {
            if (prev === 'light') return 'dark';
            if (prev === 'dark') return 'neon';
            return 'light';
        });
    };

    return { theme, setTheme, toggleTheme };
}
