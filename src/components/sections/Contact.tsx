import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import { siteConfig } from '../../data/constants';
import { Mail, MapPin, Github, Linkedin, Send } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Contact Info */}
                    <div>
                        <SectionHeader title="Let's Connect" subtitle="Contact Me" />
                        <p className="text-xl text-gray-300 mb-12 max-w-lg leading-relaxed">
                            I'm always open to discussing product design work or partnership opportunities.
                            Currently looking for new challenges.
                        </p>

                        <div className="space-y-8">
                            <a
                                href={`mailto:${siteConfig.social.email}`}
                                className="flex items-center gap-4 group p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
                            >
                                <div className="p-4 bg-primary/20 rounded-full text-primary group-hover:scale-110 transition-transform">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Email Me</p>
                                    <p className="text-xl font-bold text-white group-hover:text-primary transition-colors">{siteConfig.social.email}</p>
                                </div>
                            </a>

                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                                <div className="p-4 bg-accent/20 rounded-full text-accent">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Location</p>
                                    <p className="text-xl font-bold text-white">Gurgaon, India</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-12">
                            <Button href={siteConfig.social.github} variant="secondary" isExternal icon={<Github size={20} />}>
                                GitHub
                            </Button>
                            <Button href={siteConfig.social.linkedin} variant="outline" isExternal icon={<Linkedin size={20} />}>
                                LinkedIn
                            </Button>
                        </div>
                    </div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/5 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/10"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-400 ml-1">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-400 ml-1">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-gray-400 ml-1">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                    placeholder="Project Inquiry"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-400 ml-1">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                                    placeholder="Tell me about your project..."
                                    required
                                />
                            </div>

                            <Button type="submit" variant="primary" className="w-full justify-center" icon={<Send size={18} />}>
                                Send Message
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] -z-10" />
        </section>
    );
}
