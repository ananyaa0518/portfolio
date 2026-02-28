import React from 'react';
import { useTheme } from '../../hooks/useTheme';
import { Moon, Sun, Zap } from 'lucide-react';

export const ThemeSwitcher: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="fixed bottom-6 right-6 z-40 bg-black text-white dark:bg-white dark:text-black w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform theme-neon:bg-neon-accent theme-neon:text-neon-bg"
            aria-label="Toggle Theme"
        >
            {theme === 'light' && <Moon size={20} />}
            {theme === 'dark' && <Zap size={20} />}
            {theme === 'neon' && <Sun size={20} />}
        </button>
    );
};
