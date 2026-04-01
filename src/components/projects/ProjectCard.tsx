import { motion } from 'framer-motion';
import { Project } from '../../data/projects';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { Github, ExternalLink, Play } from 'lucide-react';
import Button from '../ui/Button';

interface ProjectCardProps {
    project: Project;
    index: number;
    onClick: () => void;
}

export default function ProjectCard({ project, index, onClick }: ProjectCardProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
        >
            <Card className="h-full flex flex-col group cursor-pointer" hoverEffect={false}>
                {/* Image */}
                <div className="relative aspect-video overflow-hidden" onClick={onClick}>
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-500 z-10" />
                    <img
                        src={project.thumbnail || "/images/projects/placeholder.jpg"}
                        alt={project.name}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Overlay Actions */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 gap-4">
                        <Button
                            className="rounded-full w-12 h-12 p-0 flex items-center justify-center"
                            aria-label="View Details"
                        >
                            <ExternalLink size={20} />
                        </Button>
                        {project.videoUrl && (
                            <Button
                                variant="secondary"
                                className="rounded-full w-12 h-12 p-0 flex items-center justify-center"
                            >
                                <Play size={20} />
                            </Button>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow" onClick={onClick}>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <span className="text-accent text-xs font-mono tracking-widest uppercase mb-1 block">
                                {project.category}
                            </span>
                            <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                                {project.name}
                            </h3>
                        </div>
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors p-2"
                        >
                            <Github size={20} />
                        </a>
                    </div>

                    <p className="text-gray-400 mb-6 line-clamp-3 flex-grow">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                        {project.technologies.slice(0, 3).map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                                {tech}
                            </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                                +{project.technologies.length - 3}
                            </Badge>
                        )}
                    </div>
                </div>
            </Card>
        </motion.div>
    );
}
