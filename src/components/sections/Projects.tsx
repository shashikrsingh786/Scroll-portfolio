import { useState } from 'react';
import { projects } from '../../data/projects';
import SectionHeader from '../ui/SectionHeader';
import ProjectCard from '../projects/ProjectCard';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectModal from '../projects/ProjectModal';

const categories = ['All', ...new Set(projects.map(p => p.category))];

export default function Projects() {
    const [filter, setFilter] = useState('All');

    const filteredProjects = projects.filter(p =>
        filter === 'All' ? true : p.category === filter
    );

    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

    return (
        <section id="projects" className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title="Selected Works" subtitle="Portfolio" />

                {/* Filters */}
                <div className="flex flex-wrap gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === cat
                                ? 'bg-white text-black'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredProjects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={index}
                                onClick={() => setSelectedProject(project)}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Modal */}
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        isOpen={!!selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </div>
        </section>
    );
}
