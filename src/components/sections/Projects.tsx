import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Play } from 'lucide-react';

const projects = [
    {
        title: 'Moodify',
        description: 'A mood detection and recommendation engine utilizing sentiment analysis.',
        stack: ['Next.js 14', 'MongoDB', 'TailwindCSS', 'VADER Sentiment', 'Chart.js', 'Cheerio', 'RSS'],
        metrics: 'Sentiment Analysis \u2022 Custom Recommendations',
        featured: false,
        link: 'https://moodifydetector.vercel.app/',
        github: 'https://github.com/ananyaa0518/Moodify'
    },
    {
        title: 'ResQAI',
        description: 'An AI-driven emergency response platform for rapid incident reporting and triaging.',
        stack: ['Next.js', 'React', 'FastAPI', 'PostgreSQL', 'TailwindCSS'],
        metrics: 'Real-time Reporting \u2022 AI Triage',
        featured: false,
        link: 'https://youtu.be/r5XmbAlUuz8',
        github: 'https://github.com/ananyaa0518/resQAI'
    },
    {
        title: 'SkillSync',
        description: 'A comprehensive student portfolio and skill-matching platform.',
        stack: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Mongoose'],
        metrics: 'Student Portfolios \u2022 Skill Matching',
        featured: false,
        link: 'https://student-portfolio-platform-jade.vercel.app/',
        github: 'https://github.com/ananyaa0518/SkillSync'
    }
];

export const Projects: React.FC = () => {
    return (
        <section id="works" className="w-full max-w-7xl mx-auto py-16 px-6 md:px-12">
            <div>
                <h2 className="text-4xl md:text-5xl font-anton uppercase mb-12 tracking-tighter">
                    .MY <span className="text-accent underline decoration-[8px] underline-offset-[12px]">PROJECTS</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[minmax(300px,auto)]">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            whileHover={{
                                y: -16,
                                rotateX: 5,
                                rotateY: 5,
                                boxShadow: "20px 20px 0px 0px var(--accent-color)"
                            }}
                            className="group border-2 border-black/10 dark:border-white/10 rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 transform-gpu bg-[#F4F4F0] dark:bg-[#111]"
                        >
                            <div>
                                {project.featured && (
                                    <div className="mb-6 w-full aspect-video bg-[#1a1a1a] flex items-center justify-center relative overflow-hidden group-hover:scale-[1.02] transition-transform">
                                        <div className="absolute inset-0 bg-accent/20 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Play size={48} className="text-white fill-current" />
                                            <span className="text-white font-space font-bold mt-2 uppercase tracking-widest">Play Demo</span>
                                        </div>
                                        {/* Placeholder for actual video/gif */}
                                        <pre className="text-accent font-mono text-xs opacity-50">&lt;video src="demo.mp4" /&gt;</pre>
                                    </div>
                                )}
                                <h3 className="text-3xl md:text-4xl font-anton uppercase mb-4 group-hover:text-accent transition-colors">
                                    {project.title}
                                </h3>
                                <p className="font-space text-lg mb-6 opacity-80">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.stack.map(tech => (
                                        <span key={tech} className="px-3 py-1 bg-black text-white dark:bg-white dark:text-black font-space text-sm font-bold uppercase">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 pt-4 border-t-2 border-black/10 dark:border-white/10 flex flex-col gap-4">
                                <div className="font-mono text-sm uppercase tracking-widest text-accent font-bold">
                                    [ {project.metrics} ]
                                </div>
                                <div className="flex gap-4">
                                    <a href={project.link} className="flex items-center gap-2 hover:text-accent font-bold font-space uppercase">
                                        <ExternalLink size={20} /> Live
                                    </a>
                                    <a href={project.github} className="flex items-center gap-2 hover:text-accent font-bold font-space uppercase">
                                        <Github size={20} /> Source
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
