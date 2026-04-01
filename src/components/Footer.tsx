import { Heart } from 'lucide-react';
import { siteConfig } from '../data/constants';

export default function Footer() {
    return (
        <footer className="py-8 border-t border-white/10 bg-black">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-400 text-sm flex items-center gap-1">
                    Designed & Built with <Heart size={14} className="text-red-500 fill-red-500" /> by
                    <span className="text-white font-medium">{siteConfig.name}</span>
                </p>

                <div className="flex items-center gap-6">
                    <a href={siteConfig.social.github} target="_blank" rel="noopener" className="text-gray-400 hover:text-white text-sm">GitHub</a>
                    <a href={siteConfig.social.linkedin} target="_blank" rel="noopener" className="text-gray-400 hover:text-white text-sm">LinkedIn</a>
                    <a href={`mailto:${siteConfig.social.email}`} className="text-gray-400 hover:text-white text-sm">Email</a>
                </div>
            </div>
        </footer>
    );
}
