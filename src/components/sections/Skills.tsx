import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, GitBranch, RefreshCw, Terminal, Code2, Database, Server, Component } from 'lucide-react';

const softSkills = [
    { name: 'Agile/Scrum', icon: RefreshCw },
    { name: 'Git Collaboration', icon: GitBranch },
    { name: 'Leadership & Mentorship', icon: Users },
];

const techSkills = [
    {
        name: 'React.js',
        icon: Component,
        snippet: `function Button({ children }) {\n  return (\n    <button className="bg-red-500 font-bold">\n      {children}\n    </button>\n  );\n}`
    },
    {
        name: 'Node.js',
        icon: Server,
        snippet: `app.get('/api/users', (req, res) => {\n  const users = await db.users.find();\n  res.json({ data: users });\n});`
    },
    {
        name: 'Python/Django',
        icon: Code2,
        snippet: `class Story(models.Model):\n    title = models.CharField(max_length=200)\n    content = models.TextField()\n    created_at = models.DateTimeField(auto_now_add=True)`
    },
    {
        name: 'PostgreSQL',
        icon: Database,
        snippet: `SELECT u.name, COUNT(o.id) \nFROM users u \nLEFT JOIN orders o ON u.id = o.user_id \nGROUP BY u.id;`
    },
    {
        name: 'AWS/Docker',
        icon: Terminal,
        snippet: `FROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nCMD ["npm", "start"]`
    }
];

export const Skills: React.FC = () => {
    const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

    return (
        <section id="skills" className="min-h-screen w-full flex flex-col md:flex-row border-b-8 border-black dark:border-white">
            {/* Left Side: Soft Skills */}
            <div className="w-full md:w-1/2 p-8 md:p-16 border-b-8 md:border-b-0 md:border-r-8 border-black dark:border-white bg-[#F4F4F0] text-black">
                <h2 className="text-5xl md:text-7xl font-anton uppercase mb-12">
                    .COMMUNICA-<br />TION <span className="text-accent">SKILLS</span>
                </h2>

                <div className="flex flex-col gap-8">
                    {softSkills.map((skill, i) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="group flex items-center gap-6 p-4 border-4 border-transparent hover:border-black transition-colors"
                        >
                            <div className="w-16 h-16 bg-black text-white flex items-center justify-center rounded-none group-hover:bg-accent transition-colors">
                                <skill.icon size={32} />
                            </div>
                            <span className="font-space font-bold text-2xl uppercase">{skill.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Right Side: Tech Skills */}
            <div className="w-full md:w-1/2 p-8 md:p-16 bg-[#0A0A0A] text-white relative">
                <h2 className="text-5xl md:text-7xl font-anton uppercase mb-12 text-right">
                    .TECHNICAL<br /><span className="text-accent">SKILLS</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {techSkills.map((skill, i) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            onMouseEnter={() => setHoveredSkill(skill.name)}
                            onMouseLeave={() => setHoveredSkill(null)}
                            className="border-2 border-white/20 p-6 flex flex-col items-center justify-center gap-4 hover:border-accent hover:bg-white/5 cursor-crosshair transition-all relative overflow-hidden"
                        >
                            <skill.icon size={48} className={`transition-colors ${hoveredSkill === skill.name ? 'text-accent' : 'text-white'}`} />
                            <span className="font-space font-bold uppercase tracking-widest">{skill.name}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Global Tooltip Area for Code Snippets */}
                <AnimatePresence>
                    {hoveredSkill && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="absolute bottom-8 left-8 right-8 bg-[#111111] border-2 border-accent p-6 pointer-events-none hidden md:block"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-3 h-3 rounded-full bg-red-500" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                <div className="w-3 h-3 rounded-full bg-green-500" />
                                <span className="ml-2 font-mono text-xs text-white/50">{hoveredSkill.toLowerCase()}.ts</span>
                            </div>
                            <pre className="font-mono text-sm text-green-400 overflow-x-hidden whitespace-pre-wrap">
                                <code>
                                    {techSkills.find(s => s.name === hoveredSkill)?.snippet}
                                </code>
                            </pre>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};
