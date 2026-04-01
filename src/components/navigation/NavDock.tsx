import { useState, useEffect } from 'react';
import { siteConfig } from '../../data/constants';

export default function NavDock() {
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.5 }
        );

        siteConfig.navItems.forEach((item) => {
            const element = document.querySelector(item.href);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4">
            {siteConfig.navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                    <a
                        key={item.name}
                        href={item.href}
                        className="group flex items-center justify-end gap-2"
                    >
                        <span
                            className={`text-xs font-mono transition-all duration-300 opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 ${isActive ? 'opacity-100 translate-x-0 text-primary' : 'text-gray-400'}`}
                        >
                            {item.name}
                        </span>
                        <div
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${isActive ? 'bg-primary scale-125' : 'bg-white/20 group-hover:bg-white/50'}`}
                        />
                    </a>
                );
            })}
        </div>
    );
}
