import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Send } from 'lucide-react';
import { SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiFigma, SiFramer } from 'react-icons/si';

const Badge = ({ children, color, icon }: { children: React.ReactNode, color: string, icon?: React.ReactNode }) => (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1a1a1a] border border-dotted border-[#555] rounded-md text-sm md:text-base font-inter text-gray-200 shadow-sm align-middle mx-1 translate-y-[-2px] hover:border-gray-400 hover:bg-[#222] transition-colors cursor-default">
        {icon ? (
            <span className="flex items-center justify-center w-3 h-3 md:w-4 md:h-4 mr-0.5">{icon}</span>
        ) : (
            <span className="w-2.5 h-2.5 rounded-full mr-0.5" style={{ backgroundColor: color }} />
        )}
        {children}
    </span>
);

export const Hero: React.FC = () => {
    const [typedText, setTypedText] = useState('');
    const fullTextPart1 = ".HI, I'M ANANYAA — ";
    const fullTextPart2 = "FULL STACK WEB DEVELOPER";
    const fullText = fullTextPart1 + fullTextPart2;

    useEffect(() => {
        let i = 0;
        const typingInterval = setInterval(() => {
            setTypedText(fullText.slice(0, i));
            i++;
            if (i > fullText.length) {
                clearInterval(typingInterval);
            }
        }, 100);
        return () => clearInterval(typingInterval);
    }, []);

    return (
        <section tabIndex={-1} autoFocus className="relative w-full flex flex-col justify-center pt-32 pb-8 px-6 md:px-12 overflow-hidden outline-none">
            {/* Bento Grid Layout */}
            <div className="max-w-7xl w-full mx-auto z-10 pt-24 md:pt-0">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">

                    {/* Main Name & Title Box (Spans 8 cols) */}
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="md:col-span-8 p-6 md:p-12 bg-[#0a0a0a] rounded-2xl border-2 border-white/10 text-white flex flex-col justify-center min-h-[400px]"
                    >
                        <div className="flex flex-col gap-6 max-w-3xl">
                            <h1 className="text-4xl md:text-6xl font-anton uppercase tracking-tighter text-white mb-4 leading-[1.1]">
                                {typedText.substring(0, fullTextPart1.length)}
                                {typedText.substring(fullTextPart1.length).length > 0 && (
                                    <span className="text-accent underline decoration-[8px] underline-offset-[12px]">
                                        {typedText.substring(fullTextPart1.length)}
                                    </span>
                                )}
                                <motion.span
                                    animate={{ opacity: [1, 0, 1] }}
                                    transition={{ repeat: Infinity, duration: 0.8 }}
                                    className="inline-block w-6 md:w-8 h-[0.8em] bg-accent align-middle ml-2"
                                />
                            </h1>

                            <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-inter mb-4">
                                I build production-ready web applications using
                                <Badge color="#61DAFB" icon={<SiReact color="#61DAFB" size={14} />}>React</Badge>,
                                <Badge color="#FFF" icon={<SiNextdotjs color="#FFF" size={14} />}>Next.js</Badge>,
                                <Badge color="#3178C6" icon={<SiTypescript color="#3178C6" size={14} />}>TypeScript</Badge>,
                                <Badge color="#339933" icon={<SiNodedotjs color="#339933" size={14} />}>Node.js</Badge>,
                                and modern databases. I also work with
                                <Badge color="#F24E1E" icon={<SiFigma color="#F24E1E" size={14} />}>Figma</Badge>
                                and <Badge color="#0055FF" icon={<SiFramer color="#0055FF" size={14} />}>Framer</Badge>
                                to design and prototype intuitive, high-converting user interfaces. Passionate about clean architecture and seamless user experiences, I focus on building scalable solutions that solve real-world problems with performance and modern aesthetics in mind.
                            </p>

                            <div className="flex flex-wrap gap-4 mt-4">
                                <a href="https://drive.google.com/file/d/1UvHKVfH9QPY7l6G7ZG54x1FEKQGYoNvF/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-[#111] text-white border-2 border-[#333] hover:border-gray-500 rounded-lg hover:bg-[#222] transition-colors font-medium font-inter">
                                    <FileText size={20} />
                                    Resume / CV
                                </a>
                                <a href="#contact" className="flex items-center gap-2 px-6 py-3 bg-white text-black border-2 border-white rounded-lg hover:bg-gray-200 transition-colors font-medium font-inter">
                                    <Send size={20} />
                                    Get in touch
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side Column (Image + Resume button) */}
                    <div className="md:col-span-4 flex flex-col gap-6 md:gap-8">

                        {/* Image Box */}
                        <motion.div
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                            className="bg-[#1a1a1a] rounded-2xl border-2 border-white/10 flex-1 overflow-hidden group relative min-h-[300px]"
                        >
                            <img
                                src="/profile.jpeg" /* Make sure your photo is named 'profile.jpeg' in the public folder */
                                alt="Ananyaa"
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0 cursor-pointer object-top"
                            />
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
};
