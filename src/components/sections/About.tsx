import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { personalInfo } from '../../data/resume';
import Button from '../ui/Button';
import { ArrowRight, Code, Zap } from 'lucide-react';
import { fadeInUp } from '../../lib/animations';

export default function About() {
    return (
        <section id="about" className="py-24 md:py-32 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden group">
                            <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10" />
                            <img
                                src="/images/profile.png"
                                alt="Shashi Kumar Singh"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                        {/* Floating Stats */}
                        <motion.div
                            className="absolute -right-4 top-10 md:right-0 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10 z-20 shadow-xl"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/20 rounded-lg text-primary">
                                    <Code size={24} />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold font-grotesk text-white">2+</p>
                                    <p className="text-xs text-gray-400 uppercase tracking-wider">Years Exp.</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="absolute -left-4 bottom-10 md:left-0 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10 z-20 shadow-xl"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-accent/20 rounded-lg text-accent">
                                    <Zap size={24} />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold font-grotesk text-white">10+</p>
                                    <p className="text-xs text-gray-400 uppercase tracking-wider">Projects</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Text Side */}
                    <div>
                        <SectionHeader title="About Me" subtitle="Who I Am" />

                        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                            {personalInfo.bio.map((paragraph, index) => (
                                <motion.p
                                    key={index}
                                    variants={fadeInUp}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                >
                                    {paragraph}
                                </motion.p>
                            ))}
                        </div>

                        <motion.div
                            className="mt-10 flex flex-wrap gap-4"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <Button href="#contact" variant="primary" icon={<ArrowRight size={18} />}>
                                Let's Talk
                            </Button>
                            <Button href={personalInfo.resumeUrl} variant="outline" isExternal icon={<Download size={18} />}>
                                Download CV
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10" />
        </section>
    );
}

import { Download } from 'lucide-react';
