import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroText() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Scene 1: Name reveal - VISIBLE IMMEDIATELY, fades out at 30%
    const opacity1 = useTransform(scrollYProgress, [0, 0.25, 0.32], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0.25, 0.32], [0, -20]);
    const scale1 = useTransform(scrollYProgress, [0.25, 0.32], [1, 0.95]);

    // Scene 2: Role (30% - 55%)
    const opacity2 = useTransform(scrollYProgress, [0.28, 0.35, 0.50, 0.58], [0, 1, 1, 0]);
    const x2 = useTransform(scrollYProgress, [0.28, 0.35], [-40, 0]);

    // Scene 3: Philosophy (55% - 80%)
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.62, 0.75, 0.82], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.55, 0.62], [30, 0]);

    // Scroll indicator - visible at start, fades out as you scroll
    const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

    // Decorative elements
    const lineWidth1 = useTransform(scrollYProgress, [0, 0.05], ['0%', '100%']);
    const lineWidth2 = useTransform(scrollYProgress, [0.30, 0.40], ['0%', '100%']);

    return (
        <div ref={containerRef} className="absolute inset-0 pointer-events-none z-30">
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* Scene 1: Name Introduction - Top Right - VISIBLE ON LOAD */}
                <motion.div
                    style={{ opacity: opacity1, y: y1, scale: scale1 }}
                    className="absolute top-16 md:top-24 right-8 md:right-16 lg:right-24"
                >
                    <div className="text-right">
                        {/* Accent line */}
                        <motion.div
                            style={{ width: lineWidth1 }}
                            className="h-[1px] bg-gradient-to-l from-accent via-accent/50 to-transparent mb-6 ml-auto"
                        />

                        {/* Greeting */}
                        <div className="flex items-center justify-end gap-3 mb-4">
                            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            <span className="text-accent/80 font-mono text-xs md:text-sm tracking-[0.3em] uppercase">
                                Available for work
                            </span>
                        </div>

                        {/* Name - Click 7 times for secret! */}
                        <h1
                            className="font-grotesk font-bold text-white leading-[0.9] pointer-events-auto cursor-pointer select-none"
                            onClick={() => (window as any).__easterEggNameClick?.()}
                        >
                            <span className="block text-3xl md:text-5xl lg:text-6xl opacity-60 mb-1">
                                Hello, I'm
                            </span>
                            <span className="block text-5xl md:text-7xl lg:text-8xl hover:text-primary transition-colors">
                                Shashi
                            </span>
                            <span className="block text-5xl md:text-7xl lg:text-8xl bg-gradient-to-r from-white via-primary to-secondary bg-clip-text text-transparent">
                                Kumar
                            </span>
                        </h1>

                        {/* Subtle tagline */}
                        <p className="mt-6 text-gray-400 text-sm md:text-base font-light tracking-wide max-w-xs ml-auto">
                            Crafting digital experiences<br />
                            <span className="text-gray-500">that leave an impression</span>
                        </p>
                    </div>
                </motion.div>

                {/* Scene 2: Role Statement - Left Side */}
                <motion.div
                    style={{ opacity: opacity2, x: x2 }}
                    className="absolute top-1/2 -translate-y-1/2 left-8 md:left-16 lg:left-24"
                >
                    <div className="relative">
                        {/* Vertical accent line */}
                        <motion.div
                            style={{ height: lineWidth2 }}
                            className="absolute -left-6 md:-left-10 top-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-transparent"
                        />

                        {/* Role label */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            </div>
                            <span className="text-gray-500 font-mono text-xs tracking-[0.2em] uppercase">
                                What I do
                            </span>
                        </div>

                        {/* Main Role */}
                        <div className="space-y-1">
                            <h2 className="text-4xl md:text-6xl lg:text-7xl font-grotesk font-bold text-white leading-[1.1] tracking-tight">
                                Full Stack
                            </h2>
                            <h2 className="text-4xl md:text-6xl lg:text-7xl font-grotesk font-bold leading-[1.1] tracking-tight">
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 via-gray-400 to-gray-600">
                                    Developer
                                </span>
                            </h2>
                        </div>

                        {/* Subtitle with emphasis */}
                        <div className="mt-8 space-y-3">
                            <div className="h-[1px] w-16 bg-gradient-to-r from-accent to-transparent" />
                            <p className="text-gray-300 text-base md:text-lg max-w-sm leading-relaxed">
                                Building <span className="text-white font-medium">scalable systems</span> and
                                <br />
                                <span className="text-white font-medium">intuitive interfaces</span>
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Scene 3: Philosophy - Right Side */}
                <motion.div
                    style={{ opacity: opacity3, y: y3 }}
                    className="absolute top-1/2 -translate-y-1/2 right-8 md:right-16 lg:right-24 text-right"
                >
                    <div className="relative max-w-md ml-auto">
                        {/* Quote mark */}
                        <span className="absolute -top-8 -right-4 text-8xl font-serif text-white/5 select-none">
                            "
                        </span>

                        {/* Label */}
                        <div className="flex items-center justify-end gap-3 mb-6">
                            <span className="text-primary/80 font-mono text-xs tracking-[0.2em] uppercase">
                                Philosophy
                            </span>
                            <div className="w-8 h-[1px] bg-primary/50" />
                        </div>

                        {/* Main Statement */}
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-grotesk text-white leading-[1.2] mb-6">
                            I transform <br />
                            <span className="italic font-light text-gray-400">complexity</span>
                            <br />
                            into <span className="text-accent font-semibold">clarity</span>
                        </h3>

                        {/* Supporting text */}
                        <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                            Every line of code tells a story.<br />
                            I make sure it's a good one.
                        </p>
                    </div>
                </motion.div>

                {/* Scroll Indicator - Bottom Center - Only visible at start */}
                <motion.div
                    style={{ opacity: scrollIndicatorOpacity }}
                    className="absolute bottom-12 md:bottom-20 left-1/2 -translate-x-1/2 text-center"
                >
                    <div className="flex flex-col items-center">
                        <p className="text-white/50 font-mono text-xs tracking-[0.2em] uppercase mb-4">
                            Scroll
                        </p>

                        {/* Animated line */}
                        <div className="relative w-[1px] h-12 md:h-16 overflow-hidden bg-white/10 rounded-full">
                            <motion.div
                                className="absolute top-0 w-full h-1/3 bg-gradient-to-b from-accent via-primary to-transparent rounded-full"
                                animate={{ y: ['-100%', '300%'] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Ambient corner accents */}
                <div className="absolute top-8 left-8 md:top-12 md:left-12">
                    <div className="w-12 h-[1px] bg-gradient-to-r from-white/20 to-transparent" />
                    <div className="w-[1px] h-12 bg-gradient-to-b from-white/20 to-transparent" />
                </div>

                <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12">
                    <div className="w-12 h-[1px] bg-gradient-to-l from-white/20 to-transparent ml-auto" />
                    <div className="w-[1px] h-12 bg-gradient-to-t from-white/20 to-transparent ml-auto" />
                </div>

            </div>
        </div>
    );
}
