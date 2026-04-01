import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../../data/projects';
import { X, ExternalLink, Github, Calendar, Layers } from 'lucide-react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import GithubStats from './GithubStats';
import { useEffect } from 'react';

interface ProjectModalProps {
    project: Project;
    isOpen: boolean;
    onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="bg-[#111] w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col pointer-events-auto"
                        >
                            {/* Header Image */}
                            <div className="relative h-64 md:h-80 shrink-0">
                                <img
                                    src={project.thumbnail}
                                    alt={project.name}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />

                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition-colors border border-white/10 backdrop-blur-md"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Content Scrollable Area */}
                            <div className="overflow-y-auto p-6 md:p-10 custom-scrollbar">
                                <div className="flex flex-col md:flex-row gap-8 md:items-start justify-between mb-8">
                                    <div>
                                        <span className="text-accent text-sm font-mono tracking-widest uppercase mb-2 block">
                                            {project.category}
                                        </span>
                                        <h2 className="text-3xl md:text-5xl font-bold font-grotesk text-white mb-4">
                                            {project.name}
                                        </h2>
                                        <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
                                            {project.description}
                                        </p>
                                    </div>

                                    <div className="flex gap-4 shrink-0">
                                        <Button href={project.githubUrl} variant="outline" isExternal icon={<Github size={20} />}>
                                            Code
                                        </Button>
                                        {project.liveUrl && (
                                            <Button href={project.liveUrl} variant="primary" isExternal icon={<ExternalLink size={20} />}>
                                                Live Demo
                                            </Button>
                                        )}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-[2fr_1fr] gap-10">
                                    <div className="space-y-8">
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-4">Key Features</h3>
                                            <ul className="space-y-2">
                                                {project.features.map((feature, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-gray-400">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* GitHub Stats Integration */}
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-4">Repository Stats</h3>
                                            <GithubStats repoUrl={project.githubUrl} />
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                                            <div className="flex items-center gap-2 mb-4 text-white font-medium">
                                                <Layers size={20} className="text-primary" />
                                                Tech Stack
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {project.technologies.map(tech => (
                                                    <Badge key={tech} variant="outline">{tech}</Badge>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                                            <div className="flex items-center gap-2 mb-4 text-white font-medium">
                                                <Calendar size={20} className="text-primary" />
                                                Status
                                            </div>
                                            <Badge
                                                variant={project.status === 'completed' ? 'accent' : 'default'}
                                                className="capitalize"
                                            >
                                                {project.status}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
