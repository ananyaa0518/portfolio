import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Play } from 'lucide-react';

const projects = [
    {
        title: 'Nexus SaaS Platform',
        description: 'A comprehensive B2B management suite with real-time analytics and predictive modeling.',
        stack: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
        metrics: '10k+ active users \u2022 99.99% Uptime',
        featured: true,
        link: '#',
        github: '#'
    },
    {
        title: 'E-Commerce Core',
        description: 'High-performance storefront API handling 5k+ requests per second.',
        stack: ['Go', 'GraphQL', 'MongoDB'],
        metrics: '$2M processed \u2022 50ms avg response',
        featured: false,
        link: '#',
        github: '#'
    },
    {
        title: 'Neural Net Visualizer',
        description: 'Interactive educational tool for understanding deep learning models in the browser.',
        stack: ['Vue.js', 'WebGL', 'TensorFlow.js'],
        metrics: 'Featured on Product Hunt \u2022 50k views',
        featured: false,
        link: '#',
        github: '#'
    },
    {
        title: 'Crypto Arbitrage Bot',
        description: 'Automated trading algorithm executing sub-millisecond trades across exchanges.',
        stack: ['Python', 'Rust', 'Docker'],
        metrics: '+24% APY \u2022 Zero downtime',
        featured: false,
        link: '#',
        github: '#'
    },
    {
        title: 'Social Audio App',
        description: 'Low-latency voice chat platform for gaming communities.',
        stack: ['React Native', 'WebRTC', 'Elixir'],
        metrics: '4.8 App Store \u2022 100k downloads',
        featured: false,
        link: '#',
        github: '#'
    },
    {
        title: 'DevOps CLI toolkit',
        description: 'A collection of shell utilities to automate infrastructure provisioning.',
        stack: ['Bash', 'Go', 'AWS CLI'],
        metrics: 'Adopted by 50+ internal teams',
        featured: false,
        link: '#',
        github: '#'
    }
];

export const Projects: React.FC = () => {
    return (
        <section id="works" className="min-h-screen w-full p-8 md:p-16 bg-neutral-bg dark:bg-dark-bg text-neutral-text dark:text-dark-text border-b-8 border-black dark:border-white">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-6xl md:text-9xl font-anton uppercase mb-16 tracking-tighter">
                    .BATTLES <span className="text-accent underline decoration-[12px] underline-offset-[16px]">WON</span>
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
                            className={`group border-4 border-black dark:border-white p-8 flex flex-col justify-between transition-all duration-300 transform-gpu bg-white dark:bg-[#111] ${project.featured ? 'md:col-span-2 lg:col-span-2 row-span-2 border-accent' : ''
                                }`}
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

                            <div className="mt-8 pt-4 border-t-2 border-black dark:border-white flex flex-col gap-4">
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
