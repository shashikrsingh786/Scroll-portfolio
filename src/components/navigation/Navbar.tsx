import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import Button from '../ui/Button';
import { siteConfig } from '../../data/constants';
import { personalInfo } from '../../data/resume';
import { Menu, X, Download } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <>
            <motion.nav
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 md:px-12",
                    isScrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent"
                )}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <a href="#" className="font-grotesk font-bold text-xl md:text-2xl tracking-tighter z-50 relative">
                        S<span className="text-primary">K</span>S<span className="text-accent">.</span>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <ul className="flex items-center gap-6">
                            {siteConfig.navItems.map((item) => (
                                <li key={item.name}>
                                    <a
                                        href={item.href}
                                        className="text-sm uppercase tracking-wider text-gray-300 hover:text-white transition-colors link-underline"
                                    >
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <Button
                            href={personalInfo.resumeUrl}
                            variant="primary"
                            icon={<Download size={16} />}
                            isExternal
                            className="px-5 py-2 text-xs"
                        >
                            Resume
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-white z-50 relative"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <motion.div
                    className="fixed inset-0 bg-black z-40 flex items-center justify-center md:hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <div className="flex flex-col items-center gap-8">
                        {siteConfig.navItems.map((item, i) => (
                            <motion.a
                                key={item.name}
                                href={item.href}
                                className="text-3xl font-bold text-white hover:text-primary transition-colors"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * i }}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </motion.a>
                        ))}

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <Button
                                href="/resume.pdf"
                                variant="primary"
                                icon={<Download size={18} />}
                                isExternal
                            >
                                Download Resume
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </>
    );
}
