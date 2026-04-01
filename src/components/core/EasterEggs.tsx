import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Real contact info
const CONTACT = {
    email: 'shashikumarsingh686@gmail.com',
    github: 'https://github.com/shashikrsingh786',
    linkedin: 'https://www.linkedin.com/in/shashi-singh-bbbb90252/'
};

// Jokes and fortunes for the terminal
const FORTUNES = [
    '"The only way to do great work is to love what you do." - Steve Jobs',
    '"Code is like humor. When you have to explain it, it\'s bad." - Cory House',
    '"First, solve the problem. Then, write the code." - John Johnson',
    '"Experience is the name everyone gives to their mistakes." - Oscar Wilde',
    '"The best error message is the one that never shows up." - Thomas Fuchs',
    '"Simplicity is the soul of efficiency." - Austin Freeman',
    '"Talk is cheap. Show me the code." - Linus Torvalds',
    '"Any fool can write code that a computer can understand. Good programmers write code that humans can understand." - Martin Fowler'
];

const DEV_JOKES = [
    'Why do programmers prefer dark mode? Because light attracts bugs! 🐛',
    'A SQL query walks into a bar, walks up to two tables and asks... "Can I join you?"',
    'Why do Java developers wear glasses? Because they can\'t C#!',
    'There are only 10 types of people in the world: those who understand binary and those who don\'t.',
    '!false - It\'s funny because it\'s true.',
    'A programmer\'s wife tells him: "Go to the store and buy a loaf of bread. If they have eggs, buy a dozen." He comes back with 12 loaves.',
    'Why do programmers hate nature? It has too many bugs.',
    'What\'s a programmer\'s favorite hangout place? Foo Bar!'
];

// Console ASCII Art
const printConsoleEasterEgg = () => {
    const styles = [
        'color: #6366f1',
        'font-size: 11px',
        'font-family: monospace',
        'font-weight: bold',
        'line-height: 1.2'
    ].join(';');

    const asciiArt = `
   ███████╗██╗  ██╗ █████╗ ███████╗██╗  ██╗██╗
   ██╔════╝██║  ██║██╔══██╗██╔════╝██║  ██║██║
   ███████╗███████║███████║███████╗███████║██║
   ╚════██║██╔══██║██╔══██║╚════██║██╔══██║██║
   ███████║██║  ██║██║  ██║███████║██║  ██║██║
   ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝
  `;

    console.log('%c' + asciiArt, styles);
    console.log('%c👋 Hey there, curious developer!', 'color: #06b6d4; font-size: 16px; font-weight: bold;');
    console.log('%cYou found the first easter egg! Here are the secrets:', 'color: #8b5cf6; font-size: 12px;');
    console.log('%c', 'padding: 2px');
    console.log('%c  🎮 Konami Code: ↑↑↓↓←→←→BA     → Matrix Rain', 'color: #22c55e; font-size: 11px;');
    console.log('%c  ⌨️  Press ` (backtick)             → Hacker Terminal', 'color: #22c55e; font-size: 11px;');
    console.log('%c  🖱️  Click my name 7 times         → Secret Message', 'color: #22c55e; font-size: 11px;');
    console.log('%c  ⏱️  Hold SPACE for 2 seconds      → Particle Explosion', 'color: #22c55e; font-size: 11px;');
    console.log('%c  🌀 Type "glitch" anywhere         → Glitch Mode', 'color: #22c55e; font-size: 11px;');
    console.log('%c  🎉 Type "hire" anywhere           → Celebration!', 'color: #22c55e; font-size: 11px;');
    console.log('%c', 'padding: 2px');
    console.log('%c📧 ' + CONTACT.email, 'color: #f59e0b; font-size: 11px;');
    console.log('%c🔗 ' + CONTACT.github, 'color: #f59e0b; font-size: 11px;');
    console.log('%c💼 ' + CONTACT.linkedin, 'color: #f59e0b; font-size: 11px;');
    console.log('%c', 'padding: 2px');
    console.log('%cLet\'s build something amazing together! 🚀', 'color: #ec4899; font-size: 12px; font-weight: bold;');
};

// Matrix Rain Component
function MatrixRain({ onComplete }: { onComplete: () => void }) {
    useEffect(() => {
        const timer = setTimeout(onComplete, 5000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black overflow-hidden pointer-events-none"
        >
            <div className="matrix-rain">
                {Array.from({ length: 50 }).map((_, i) => (
                    <div
                        key={i}
                        className="matrix-column"
                        style={{
                            left: `${i * 2}%`,
                            animationDelay: `${Math.random() * 2}s`,
                            animationDuration: `${2 + Math.random() * 3}s`
                        }}
                    >
                        {Array.from({ length: 30 }).map((_, j) => (
                            <span key={j} style={{ animationDelay: `${j * 0.1}s` }}>
                                {String.fromCharCode(0x30A0 + Math.random() * 96)}
                            </span>
                        ))}
                    </div>
                ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                    className="text-center"
                >
                    <p className="text-green-500 font-mono text-2xl md:text-4xl mb-4">ACCESS GRANTED</p>
                    <p className="text-green-400/60 font-mono text-sm">Welcome to the Matrix, Shashi</p>
                </motion.div>
            </div>
            <style>{`
        .matrix-rain { position: absolute; inset: 0; overflow: hidden; }
        .matrix-column {
          position: absolute; top: -100%; display: flex; flex-direction: column;
          animation: matrix-fall linear infinite; color: #22c55e;
          font-family: monospace; font-size: 14px; text-shadow: 0 0 10px #22c55e;
        }
        .matrix-column span { opacity: 0; animation: matrix-glow 0.5s ease-out forwards; }
        @keyframes matrix-fall { to { transform: translateY(300%); } }
        @keyframes matrix-glow { to { opacity: 1; } }
      `}</style>
        </motion.div>
    );
}

// Glitch Effect Component
function GlitchMode({ onComplete }: { onComplete: () => void }) {
    useEffect(() => {
        const timer = setTimeout(onComplete, 3000);
        document.body.classList.add('glitch-active');
        return () => {
            clearTimeout(timer);
            document.body.classList.remove('glitch-active');
        };
    }, [onComplete]);

    return (
        <>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
            >
                <div className="glitch-overlay" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.h1
                        className="glitch-text text-6xl md:text-8xl font-bold font-grotesk text-white"
                        initial={{ scale: 0.8 }}
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 0.1, repeat: Infinity }}
                    >
                        SYSTEM ERROR
                    </motion.h1>
                </div>
            </motion.div>
            <style>{`
        .glitch-active { animation: glitch-shake 0.1s infinite; }
        @keyframes glitch-shake {
          0%, 100% { transform: translate(0); }
          25% { transform: translate(-5px, 5px); }
          50% { transform: translate(5px, -5px); }
          75% { transform: translate(-5px, -5px); }
        }
        .glitch-overlay {
          position: absolute; inset: 0;
          background: repeating-linear-gradient(
            0deg, transparent, transparent 2px, rgba(0, 255, 0, 0.03) 2px, rgba(0, 255, 0, 0.03) 4px
          );
          animation: glitch-scan 0.5s linear infinite;
        }
        @keyframes glitch-scan { to { background-position: 0 100%; } }
        .glitch-text {
          text-shadow: 3px 0 #ff0000, -3px 0 #00ffff;
          animation: glitch-text 0.3s infinite;
        }
        @keyframes glitch-text {
          0%, 100% { text-shadow: 3px 0 #ff0000, -3px 0 #00ffff; }
          33% { text-shadow: -3px 0 #ff0000, 3px 0 #00ffff; }
          66% { text-shadow: 0 3px #ff0000, 0 -3px #00ffff; }
        }
      `}</style>
        </>
    );
}

// Hire Me Celebration
function HireMeCelebration({ onComplete }: { onComplete: () => void }) {
    const [confetti, setConfetti] = useState<Array<{ id: number; x: number; color: string; delay: number }>>([]);

    useEffect(() => {
        const particles = Array.from({ length: 100 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            color: ['#6366f1', '#8b5cf6', '#06b6d4', '#22c55e', '#f59e0b', '#ec4899', '#ef4444'][Math.floor(Math.random() * 7)],
            delay: Math.random() * 0.5
        }));
        setConfetti(particles);

        const timer = setTimeout(onComplete, 5000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
        >
            {/* Confetti */}
            {confetti.map(c => (
                <motion.div
                    key={c.id}
                    initial={{ y: -20, x: `${c.x}vw`, rotate: 0, opacity: 1 }}
                    animate={{ y: '110vh', rotate: 720, opacity: [1, 1, 0] }}
                    transition={{ duration: 3 + Math.random() * 2, delay: c.delay, ease: 'linear' }}
                    style={{
                        position: 'absolute',
                        width: 10 + Math.random() * 10,
                        height: 10 + Math.random() * 10,
                        backgroundColor: c.color,
                        borderRadius: Math.random() > 0.5 ? '50%' : '0'
                    }}
                />
            ))}

            {/* Message */}
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
                    className="text-center"
                >
                    <motion.p
                        className="text-6xl md:text-8xl mb-4"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                    >
                        🎉
                    </motion.p>
                    <h2 className="text-4xl md:text-6xl font-bold font-grotesk text-white mb-4">
                        Let's Work Together!
                    </h2>
                    <p className="text-xl text-gray-300 mb-6">You discovered the secret hiring button!</p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                        <motion.a
                            href={`mailto:${CONTACT.email}?subject=Let's Work Together!`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold pointer-events-auto hover:scale-105 transition-transform"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            📧 Email Me
                        </motion.a>
                        <motion.a
                            href={CONTACT.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 bg-[#0077b5] rounded-full text-white font-semibold pointer-events-auto hover:scale-105 transition-transform"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            💼 LinkedIn
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

// Interactive Hacker Terminal
function HackerMode({ onClose }: { onClose: () => void }) {
    const [lines, setLines] = useState<string[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [showInput, setShowInput] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const terminalRef = useRef<HTMLDivElement>(null);

    const hackerLines = [
        '██████████████████████████████████████████████████',
        '█                                                █',
        '█  SHASHI KUMAR SINGH - DEVELOPER TERMINAL v1.0  █',
        '█                                                █',
        '██████████████████████████████████████████████████',
        '',
        '> Establishing secure connection...',
        '> Authenticating... [OK]',
        '> Loading developer profile...',
        '',
        '> Name: Shashi Kumar Singh',
        '> Role: Full Stack Developer',
        '> Status: 🟢 Available for opportunities',
        '',
        '> Type "help" for commands'
    ];

    const commands: Record<string, () => string[]> = {
        help: () => [
            '',
            '╔═══════════════════════════════════════════════════╗',
            '║                 AVAILABLE COMMANDS                 ║',
            '╠═══════════════════════════════════════════════════╣',
            '║  about      → Who is Shashi?                      ║',
            '║  skills     → Technical superpowers               ║',
            '║  contact    → Get in touch                        ║',
            '║  projects   → Featured work                       ║',
            '║  fortune    → Developer wisdom                    ║',
            '║  joke       → Laugh a little                      ║',
            '║  whoami     → Current user info                   ║',
            '║  sudo hire  → 🔥 THE SECRET COMMAND 🔥            ║',
            '║  neofetch   → System info                         ║',
            '║  clear      → Clear terminal                      ║',
            '║  exit       → Close terminal                      ║',
            '╚═══════════════════════════════════════════════════╝',
            ''
        ],
        about: () => [
            '',
            '┌─────────────────────────────────────────────────┐',
            '│              SHASHI KUMAR SINGH                 │',
            '│              Full Stack Developer               │',
            '├─────────────────────────────────────────────────┤',
            '│                                                 │',
            '│  🎯 Passionate about building scalable apps     │',
            '│  🚀 3+ years of development experience          │',
            '│  💡 Problem solver & quick learner              │',
            '│  🌍 Based in India                              │',
            '│  ☕ Fueled by coffee and curiosity              │',
            '│                                                 │',
            '│  "Transforming complexity into simplicity"      │',
            '│                                                 │',
            '└─────────────────────────────────────────────────┘',
            ''
        ],
        skills: () => [
            '',
            '╔══════════════════════════════════════════════════╗',
            '║              TECHNICAL SKILLS                     ║',
            '╠══════════════════════════════════════════════════╣',
            '║                                                   ║',
            '║  FRONTEND                                         ║',
            '║  ████████████████░░░░ React.js      [████████ 90%]║',
            '║  ███████████████░░░░░ Next.js       [███████░ 85%]║',
            '║  ████████████████░░░░ TypeScript    [████████ 90%]║',
            '║  ██████████████░░░░░░ Tailwind CSS  [███████░ 80%]║',
            '║                                                   ║',
            '║  BACKEND                                          ║',
            '║  ████████████████░░░░ Node.js       [████████ 90%]║',
            '║  ██████████████░░░░░░ Python        [███████░ 80%]║',
            '║  █████████████░░░░░░░ Java          [██████░░ 75%]║',
            '║  ███████████████░░░░░ Express.js    [███████░ 85%]║',
            '║                                                   ║',
            '║  DATABASE & CLOUD                                 ║',
            '║  ███████████████░░░░░ PostgreSQL    [███████░ 85%]║',
            '║  ██████████████░░░░░░ MongoDB       [███████░ 80%]║',
            '║  █████████████░░░░░░░ AWS           [██████░░ 75%]║',
            '║  ██████████████░░░░░░ Docker        [███████░ 80%]║',
            '║                                                   ║',
            '╚══════════════════════════════════════════════════╝',
            ''
        ],
        contact: () => [
            '',
            '┌─────────────────────────────────────────────────┐',
            '│              GET IN TOUCH                       │',
            '├─────────────────────────────────────────────────┤',
            '│                                                 │',
            '│  📧 Email:                                      │',
            `│     ${CONTACT.email}             │`,
            '│                                                 │',
            '│  🔗 GitHub:                                     │',
            `│     ${CONTACT.github}      │`,
            '│                                                 │',
            '│  💼 LinkedIn:                                   │',
            `│     ${CONTACT.linkedin.substring(0, 45)}│`,
            '│                                                 │',
            '│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │',
            '│  💬 "Always open to interesting conversations!" │',
            '│                                                 │',
            '└─────────────────────────────────────────────────┘',
            ''
        ],
        projects: () => [
            '',
            '╔══════════════════════════════════════════════════╗',
            '║              FEATURED PROJECTS                    ║',
            '╠══════════════════════════════════════════════════╣',
            '║                                                   ║',
            '║  🚀 PROJECT PORTFOLIO                             ║',
            '║     This very website you\'re exploring!          ║',
            '║     Stack: React, TypeScript, Framer Motion      ║',
            '║                                                   ║',
            '║  🔧 More projects on GitHub:                      ║',
            `║     ${CONTACT.github}       ║`,
            '║                                                   ║',
            '╚══════════════════════════════════════════════════╝',
            ''
        ],
        fortune: () => ['', `> 🔮 ${FORTUNES[Math.floor(Math.random() * FORTUNES.length)]}`, ''],
        joke: () => ['', `> 😄 ${DEV_JOKES[Math.floor(Math.random() * DEV_JOKES.length)]}`, ''],
        whoami: () => [
            '',
            '> User: visitor',
            '> Session: guest_' + Math.random().toString(36).substring(7),
            '> Access Level: Explorer 🔍',
            '> Status: Curious developer detected!',
            ''
        ],
        'sudo hire': () => [
            '',
            '> 🔐 Sudo access granted...',
            '> ⚡ Initiating hire sequence...',
            '> 🎉 CONGRATULATIONS!',
            '',
            '> You\'ve unlocked the secret hiring mode!',
            '> Check your screen for the celebration...',
            ''
        ],
        neofetch: () => [
            '',
            '        ████████████████        shashi@portfolio',
            '      ██              ██        ────────────────',
            '    ██   ██████████   ██        OS: Developer OS',
            '   ██   ██        ██   ██       Host: Web Browser',
            '  ██   ██          ██   ██      Kernel: React 18',
            '  ██   ██  ❤️  ❤️  ██   ██      Uptime: Always On',
            '  ██   ██          ██   ██      Shell: TypeScript',
            '   ██   ██        ██   ██       Resolution: Infinite',
            '    ██   ██████████   ██        Terminal: Hacker Mode',
            '      ██              ██        CPU: Coffee Powered',
            '        ████████████████        Memory: Full of Ideas',
            '',
            '  shashi@portfolio ~ $',
            ''
        ],
        clear: () => [],
        exit: () => []
    };

    useEffect(() => {
        let index = 0;
        setIsTyping(true);
        const interval = setInterval(() => {
            if (index < hackerLines.length) {
                setLines(prev => [...prev, hackerLines[index]]);
                index++;
            } else {
                clearInterval(interval);
                setShowInput(true);
                setIsTyping(false);
                setTimeout(() => inputRef.current?.focus(), 100);
            }
        }, 80);

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEscape);

        return () => {
            clearInterval(interval);
            window.removeEventListener('keydown', handleEscape);
        };
    }, []);

    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [lines]);

    const handleCommand = (cmd: string) => {
        const trimmedCmd = cmd.trim().toLowerCase();
        setLines(prev => [...prev, `$ ${cmd}`]);

        if (trimmedCmd === 'exit') {
            onClose();
            return;
        }

        if (trimmedCmd === 'clear') {
            setLines([]);
            setInputValue('');
            return;
        }

        if (trimmedCmd === 'sudo hire') {
            const result = commands['sudo hire']();
            setLines(prev => [...prev, ...result]);
            setTimeout(() => {
                (window as any).__triggerHireMe?.();
            }, 1500);
            setInputValue('');
            return;
        }

        const commandFn = commands[trimmedCmd];
        if (commandFn) {
            const result = commandFn();
            setLines(prev => [...prev, ...result]);
        } else if (trimmedCmd) {
            setLines(prev => [
                ...prev,
                `> Command not found: ${trimmedCmd}`,
                '> Type "help" for available commands',
                ''
            ]);
        }

        setInputValue('');
    };

    const getLineColor = (line: string) => {
        if (!line) return 'text-green-400';
        if (line.startsWith('█') || line.includes('═') || line.includes('─') || line.includes('│') || line.includes('┌') || line.includes('└') || line.includes('├') || line.includes('╔') || line.includes('╚') || line.includes('║')) return 'text-primary/80';
        if (line.includes('[OK]')) return 'text-green-500';
        if (line.includes('🔥') || line.includes('SECRET') || line.includes('CONGRATULATIONS')) return 'text-yellow-400';
        if (line.includes('🟢')) return 'text-green-400';
        if (line.startsWith('$')) return 'text-cyan-400';
        if (line.startsWith('>')) return 'text-green-400';
        return 'text-gray-300';
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full max-w-4xl bg-[#0d1117] rounded-xl border border-gray-800 shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-gray-800">
                    <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-4 text-gray-400 text-sm font-mono">shashi@portfolio:~</span>
                    <span className="ml-auto text-gray-600 text-xs font-mono">zsh</span>
                </div>

                {/* Terminal Body */}
                <div
                    ref={terminalRef}
                    className="p-4 h-[70vh] overflow-y-auto font-mono text-sm bg-[#0d1117]"
                    style={{ scrollbarWidth: 'thin', scrollbarColor: '#30363d #0d1117' }}
                >
                    <div className="space-y-0.5">
                        {lines.map((line, i) => (
                            <motion.pre
                                key={i}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.05 }}
                                className={`${getLineColor(line)} whitespace-pre font-mono text-[13px] leading-relaxed`}
                            >
                                {line}
                            </motion.pre>
                        ))}
                    </div>

                    {/* Input Line */}
                    {showInput && (
                        <div className="flex items-center mt-1 text-green-400">
                            <span className="text-cyan-400 mr-2">$</span>
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => { if (e.key === 'Enter') handleCommand(inputValue); }}
                                className="flex-1 bg-transparent border-none outline-none text-green-400 caret-green-400 font-mono text-[13px]"
                                autoFocus
                                spellCheck={false}
                                autoComplete="off"
                            />
                            <span className="animate-pulse text-green-400">▋</span>
                        </div>
                    )}

                    {isTyping && (
                        <span className="animate-pulse text-green-400">▋</span>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
}

// Particle Explosion
function ParticleExplosion({ x, y, onComplete }: { x: number; y: number; onComplete: () => void }) {
    useEffect(() => {
        const timer = setTimeout(onComplete, 2000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    const particles = Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        angle: (i / 60) * 360,
        distance: 80 + Math.random() * 250,
        size: 4 + Math.random() * 10,
        color: ['#6366f1', '#8b5cf6', '#06b6d4', '#22c55e', '#f59e0b', '#ec4899'][Math.floor(Math.random() * 6)]
    }));

    return (
        <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
            {particles.map(p => (
                <motion.div
                    key={p.id}
                    initial={{ x, y, scale: 1, opacity: 1 }}
                    animate={{
                        x: x + Math.cos(p.angle * Math.PI / 180) * p.distance,
                        y: y + Math.sin(p.angle * Math.PI / 180) * p.distance,
                        scale: 0,
                        opacity: 0
                    }}
                    transition={{ duration: 1.2 + Math.random() * 0.5, ease: 'easeOut' }}
                    style={{
                        position: 'absolute',
                        width: p.size,
                        height: p.size,
                        borderRadius: '50%',
                        backgroundColor: p.color,
                        boxShadow: `0 0 15px ${p.color}`
                    }}
                />
            ))}
            <motion.div
                initial={{ x: x - 75, y: y - 75, scale: 0, opacity: 1 }}
                animate={{ scale: 4, opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute w-[150px] h-[150px] rounded-full border-4 border-primary"
            />
            <motion.p
                initial={{ x: x - 50, y: y - 20, opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 1, 0], scale: 1, y: y - 60 }}
                transition={{ duration: 1.5 }}
                className="absolute text-white font-bold text-xl"
            >
                ✨ Magic! ✨
            </motion.p>
        </div>
    );
}

// Secret Message
function SecretMessage({ onClose }: { onClose: () => void }) {
    useEffect(() => {
        const timer = setTimeout(onClose, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] bg-gradient-to-r from-primary via-secondary to-accent p-[2px] rounded-2xl"
        >
            <div className="bg-[#0d1117] px-8 py-6 rounded-2xl">
                <p className="text-2xl mb-2">🎉✨🚀</p>
                <p className="text-white text-center font-grotesk text-lg">
                    <span className="font-bold text-primary">Fun Fact:</span> You clicked 7 times!
                </p>
                <p className="text-gray-300 text-center mt-2">
                    This portfolio was crafted with ❤️ and way too much ☕
                </p>
                <p className="text-gray-500 text-sm text-center mt-3">
                    Try typing "hire" anywhere on the page...
                </p>
            </div>
        </motion.div>
    );
}

export default function EasterEggs() {
    const [showMatrix, setShowMatrix] = useState(false);
    const [showHacker, setShowHacker] = useState(false);
    const [showGlitch, setShowGlitch] = useState(false);
    const [showHireMe, setShowHireMe] = useState(false);
    const [showParticles, setShowParticles] = useState<{ x: number; y: number } | null>(null);
    const [showSecret, setShowSecret] = useState(false);
    const [nameClickCount, setNameClickCount] = useState(0);
    const [konamiProgress, setKonamiProgress] = useState(0);
    const [spaceHoldStart, setSpaceHoldStart] = useState<number | null>(null);
    const [typedBuffer, setTypedBuffer] = useState('');

    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

    // Console easter egg on mount
    useEffect(() => {
        printConsoleEasterEgg();
    }, []);

    // Expose hire trigger for terminal
    useEffect(() => {
        (window as any).__triggerHireMe = () => setShowHireMe(true);
        return () => { delete (window as any).__triggerHireMe; };
    }, []);

    // Konami Code + typed word detection
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (showHacker) return;

            // Check for input fields
            const target = e.target as HTMLElement;
            if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

            const key = e.key;

            // Konami code detection
            if (key === konamiCode[konamiProgress]) {
                const newProgress = konamiProgress + 1;
                setKonamiProgress(newProgress);
                if (newProgress === konamiCode.length) {
                    setShowMatrix(true);
                    setKonamiProgress(0);
                }
            } else if (!['Shift', 'Control', 'Alt', 'Meta'].includes(key)) {
                setKonamiProgress(0);
            }

            // Backtick for hacker mode
            if (key === '`') {
                e.preventDefault();
                setShowHacker(prev => !prev);
                return;
            }

            // Typed word detection (glitch, hire)
            if (key.length === 1) {
                const newBuffer = (typedBuffer + key.toLowerCase()).slice(-10);
                setTypedBuffer(newBuffer);

                if (newBuffer.endsWith('glitch')) {
                    setShowGlitch(true);
                    setTypedBuffer('');
                } else if (newBuffer.endsWith('hire')) {
                    setShowHireMe(true);
                    setTypedBuffer('');
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [konamiProgress, showHacker, typedBuffer]);

    // Space hold detection
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (showHacker) return;
            if (e.code === 'Space' && !e.repeat && !spaceHoldStart) {
                const target = e.target as HTMLElement;
                if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
                e.preventDefault();
                setSpaceHoldStart(Date.now());
            }
        };

        const handleKeyUp = (e: KeyboardEvent) => {
            if (e.code === 'Space' && spaceHoldStart) {
                const holdDuration = Date.now() - spaceHoldStart;
                if (holdDuration >= 2000) {
                    setShowParticles({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
                }
                setSpaceHoldStart(null);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [spaceHoldStart, showHacker]);

    // Name click detection
    useEffect(() => {
        (window as any).__easterEggNameClick = () => {
            const newCount = nameClickCount + 1;
            setNameClickCount(newCount);
            if (newCount >= 7) {
                setShowSecret(true);
                setNameClickCount(0);
            }
        };
        return () => { delete (window as any).__easterEggNameClick; };
    }, [nameClickCount]);

    return (
        <>
            <AnimatePresence>
                {showMatrix && <MatrixRain onComplete={() => setShowMatrix(false)} />}
                {showHacker && <HackerMode onClose={() => setShowHacker(false)} />}
                {showGlitch && <GlitchMode onComplete={() => setShowGlitch(false)} />}
                {showHireMe && <HireMeCelebration onComplete={() => setShowHireMe(false)} />}
                {showParticles && (
                    <ParticleExplosion
                        x={showParticles.x}
                        y={showParticles.y}
                        onComplete={() => setShowParticles(null)}
                    />
                )}
                {showSecret && <SecretMessage onClose={() => setShowSecret(false)} />}
            </AnimatePresence>

            {/* Space hold indicator */}
            <AnimatePresence>
                {spaceHoldStart && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[90]"
                    >
                        <div className="bg-black/90 backdrop-blur-md border border-primary/30 rounded-2xl px-6 py-4 flex items-center gap-4">
                            <div className="relative w-10 h-10">
                                <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(99,102,241,0.2)" strokeWidth="3" />
                                    <motion.circle
                                        cx="18" cy="18" r="16" fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round"
                                        strokeDasharray="100"
                                        initial={{ strokeDashoffset: 100 }}
                                        animate={{ strokeDashoffset: 0 }}
                                        transition={{ duration: 2, ease: 'linear' }}
                                    />
                                </svg>
                                <span className="absolute inset-0 flex items-center justify-center text-lg">✨</span>
                            </div>
                            <div>
                                <p className="text-white text-sm font-medium">Hold for magic...</p>
                                <p className="text-gray-500 text-xs">Keep holding SPACE</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
