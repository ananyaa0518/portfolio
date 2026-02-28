import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PageTransitionProps {
    children: React.ReactNode;
    isAnimating: boolean;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children, isAnimating }) => {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={isAnimating ? 'animating' : 'content'}
                initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
                animate={{ opacity: 1, clipPath: 'circle(150% at 50% 50%)' }}
                exit={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                className="w-full h-full min-h-screen"
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
};
