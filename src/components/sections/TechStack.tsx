import { motion } from 'framer-motion';
import { skillCategories } from '../../data/skills';
import SectionHeader from '../ui/SectionHeader';
import Card from '../ui/Card';
import { useState } from 'react';

export default function TechStack() {
    const [activeCategory, setActiveCategory] = useState(skillCategories[0].name);

    return (
        <section id="skills" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title="Tech Arsenal" subtitle="Skills & Tools" alignment="center" />

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {skillCategories.map((cat) => (
                        <button
                            key={cat.name}
                            onClick={() => setActiveCategory(cat.name)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat.name
                                    ? 'bg-primary text-white shadow-lg shadow-primary/25 scale-105'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                        >
                            <div className="flex items-center gap-2">
                                <cat.icon size={16} />
                                {cat.name}
                            </div>
                        </button>
                    ))}
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories
                        .find(cat => cat.name === activeCategory)
                        ?.skills.map((skill, index) => (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                            >
                                <Card className="p-6 h-full flex flex-col justify-center">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                                        <span className="text-primary font-mono">{skill.proficiency}%</span>
                                    </div>
                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-primary to-accent"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.proficiency}%` }}
                                            transition={{ duration: 1, ease: "easeOut" }}
                                        />
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                </div>
            </div>
        </section>
    );
}
