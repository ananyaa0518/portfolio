import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Terminal as TerminalIcon } from 'lucide-react';

export const Contact: React.FC = () => {
    const [typedText, setTypedText] = useState('');
    const fullTextPart1 = "LET'S BUILD ";
    const fullTextPart2 = "YOUR STORY.";
    const fullText = fullTextPart1 + fullTextPart2;

    const [terminalHistory, setTerminalHistory] = useState([
        { type: 'system', text: 'Initialize secure connection to [ANANYAA] server...' },
        { type: 'system', text: 'Connection established. Type your message below.' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [step, setStep] = useState<'email' | 'message' | 'done'>('email');
    const [emailCache, setEmailCache] = useState('');

    const inputRef = useRef<HTMLInputElement>(null);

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

    const handleTerminalSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        setTerminalHistory(prev => [...prev, { type: 'user', text: `> ${inputValue}` }]);

        if (step === 'email') {
            if (inputValue.includes('@') && inputValue.includes('.')) {
                setEmailCache(inputValue);
                setStep('message');
                setTimeout(() => {
                    setTerminalHistory(prev => [...prev, { type: 'system', text: 'Email accepted. Please enter your message:' }]);
                }, 500);
            } else {
                setTimeout(() => {
                    setTerminalHistory(prev => [...prev, { type: 'error', text: 'ERR: Invalid email format. Try again:' }]);
                }, 500);
            }
        } else if (step === 'message') {
            setStep('done');

            // Send to Web3Forms
            setTimeout(async () => {
                setTerminalHistory(prev => [...prev, { type: 'system', text: 'Transmitting payload to network...' }]);

                try {
                    const response = await fetch("https://api.web3forms.com/submit", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Accept: "application/json",
                        },
                        body: JSON.stringify({
                            access_key: "2fe17f6c-da4b-4557-bc92-0bab7356c055",
                            subject: "New Message from Terminal Portfolio",
                            email: emailCache,
                            message: inputValue,
                        }),
                    });

                    const result = await response.json();

                    if (result.success) {
                        setTerminalHistory(prev => [
                            ...prev,
                            { type: 'success', text: 'SUCCESS: Payload delivered to Ananyaa.' }
                        ]);
                    } else {
                        throw new Error("API rejected payload.");
                    }
                } catch (error) {
                    setTerminalHistory(prev => [
                        ...prev,
                        { type: 'error', text: 'ERR: Transmission failed. Network interference detected.' }
                    ]);
                }
            }, 500);
        }

        setInputValue('');
    };

    return (
        <section id="contact" className="w-full max-w-7xl mx-auto flex flex-col justify-between py-16 px-6 md:px-12">
            <div className="w-full flex-grow flex flex-col md:flex-row gap-8 md:gap-16">
                {/* Left Side: CTA & Socials */}
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <h2 className="text-4xl md:text-5xl font-anton uppercase mb-12 tracking-tighter">
                        .{typedText.substring(0, fullTextPart1.length)}
                        {typedText.substring(fullTextPart1.length).length > 0 && (
                            <span className="text-accent underline decoration-[8px] underline-offset-[12px]">
                                {typedText.substring(fullTextPart1.length)}
                            </span>
                        )}
                        <motion.span
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="inline-block w-8 h-[1em] bg-accent align-middle ml-2"
                        />
                    </h2>

                    <div className="mt-12 flex gap-6">
                        <a href="https://github.com/ananyaa0518" target="_blank" rel="noopener noreferrer" className="w-16 h-16 rounded-2xl border-2 border-black/20 dark:border-white/20 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all transform hover:-translate-y-2 group">
                            <Github size={32} className="group-hover:scale-110 transition-transform" />
                        </a>
                        <a href="https://www.linkedin.com/in/ananyaa1805/" target="_blank" rel="noopener noreferrer" className="w-16 h-16 rounded-2xl border-2 border-black/20 dark:border-white/20 flex items-center justify-center hover:bg-[#0A66C2] hover:border-transparent hover:text-white transition-all transform hover:-translate-y-2 group">
                            <Linkedin size={32} className="group-hover:scale-110 transition-transform" />
                        </a>
                        <a href="https://x.com/ananyaaa_err" target="_blank" rel="noopener noreferrer" className="w-16 h-16 rounded-2xl border-2 border-black/20 dark:border-white/20 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all transform hover:-translate-y-2 group">
                            <Twitter size={32} className="group-hover:scale-110 transition-transform" />
                        </a>
                    </div>
                </div>

                {/* Right Side: Terminal Simulation */}
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <div
                        className="w-full h-[400px] md:h-[500px] rounded-2xl bg-[#0c0c0c] border-2 border-white/20 flex flex-col font-mono text-sm md:text-base relative cursor-text overflow-hidden"
                        onClick={() => inputRef.current?.focus()}
                    >
                        <div className="h-10 bg-[#1a1a1a] border-b-2 border-white/20 flex items-center px-4 gap-2 text-white/50">
                            <TerminalIcon size={16} />
                            <span>contact_form.sh</span>
                        </div>

                        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-2">
                            {terminalHistory.map((line, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`
                    ${line.type === 'system' ? 'text-blue-400' : ''}
                    ${line.type === 'error' ? 'text-red-500' : ''}
                    ${line.type === 'success' ? 'text-green-400' : ''}
                    ${line.type === 'user' ? 'text-white' : ''}
                  `}
                                >
                                    {line.text}
                                </motion.div>
                            ))}

                            {step !== 'done' && (
                                <form onSubmit={handleTerminalSubmit} className="flex gap-2 mt-2">
                                    <span className="text-accent">{step === 'email' ? 'guest@ananyaa:~$ email=' : 'guest@ananyaa:~$ msg='}</span>
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        className="flex-1 bg-transparent border-none outline-none text-white focus:ring-0 p-0"
                                        autoFocus
                                    />
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full flex justify-between items-end mt-16 font-space font-bold uppercase tracking-widest text-sm opacity-60">
                <div><div>Design & Developed by Ananyaa</div>
                    <div>&copy;2026. All rights reserved.</div></div>
                <div className="hover:text-accent transition-colors duration-300">The End? Nah, plot twist incoming.</div>
            </div>
        </section>
    );
};
