import React from 'react';
import { motion } from 'framer-motion';
import { PenTool } from 'lucide-react';
import {
    SiNextdotjs,
    SiReact,
    SiNodedotjs,
    SiFastapi,
    SiPostgresql,
    SiMongodb,
    SiJavascript,
    SiGit,
    SiFigma,
    SiFramer
} from 'react-icons/si';

const skills = [
    { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
    { name: 'React.js', icon: SiReact, color: '#61DAFB' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'Git', icon: SiGit, color: '#F05032' },
    { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
    { name: 'Framer', icon: SiFramer, color: '#0055FF' },
    { name: 'UI Design', icon: PenTool, color: '#FF00FF' },
];

export const Skills: React.FC = () => {
    return (
        <section id="skills" className="w-full max-w-7xl mx-auto py-16 px-6 md:px-12">
            <h2 className="text-4xl md:text-5xl font-anton uppercase mb-12 tracking-tighter text-white">
                .TECHNOLOGIES <span className="text-accent underline decoration-[8px] underline-offset-[12px]">& TOOLS</span>
            </h2>

            <div className="flex flex-wrap gap-3 md:gap-4">
                {skills.map((skill, i) => (
                    <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center gap-2.5 px-4 py-2 md:px-5 md:py-3 bg-[#1a1a1a] border-2 border-dotted border-[#555] rounded-xl hover:border-gray-400 hover:bg-[#222] transition-colors cursor-default"
                    >
                        <skill.icon size={20} color={skill.color} className="md:w-5 md:h-5" />
                        <span className="font-inter font-medium text-sm md:text-base text-gray-200">
                            {skill.name}
                        </span>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 flex flex-col gap-4 text-gray-300 font-inter text-sm md:text-base leading-relaxed max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="flex gap-3"
                >
                    <span className="text-gray-500 mt-0.5">•</span>
                    <p>Translating Figma UI/UX designs into pixel-perfect, responsive interfaces using Next.js, React, and Tailwind CSS</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex gap-3"
                >
                    <span className="text-gray-500 mt-0.5">•</span>
                    <p>Developing scalable full-stack web applications with secure REST APIs and optimized database architecture</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex gap-3"
                >
                    <span className="text-gray-500 mt-0.5">•</span>
                    <p>Designing intuitive user experiences with modern UI systems focused on usability, accessibility, and performance</p>
                </motion.div>
            </div>
        </section>
    );
};
