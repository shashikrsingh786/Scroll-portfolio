import { motion } from 'framer-motion';
import { experiences } from '../../data/resume';
import SectionHeader from '../ui/SectionHeader';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
    return (
        <section id="experience" className="py-24 bg-white/5 relative">
            <div className="max-w-6xl mx-auto px-6">
                <SectionHeader title="Work Journey" subtitle="Experience" />

                <div className="relative border-l border-white/10 ml-4 md:ml-12 pl-8 md:pl-12 space-y-16">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[45px] md:-left-[61px] top-0 w-6 h-6 rounded-full bg-black border-4 border-primary shadow-[0_0_10px_rgba(99,102,241,0.5)] z-10" />

                            <Card className="p-8 relative overflow-visible">
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-1">{exp.position}</h3>
                                        <div className="flex items-center gap-2 text-primary font-medium">
                                            <Briefcase size={16} />
                                            <span>{exp.company}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-400 font-mono text-sm bg-white/5 px-3 py-1 rounded border border-white/5 w-fit">
                                        <Calendar size={14} />
                                        <span>{exp.startDate} - {exp.endDate}</span>
                                    </div>
                                </div>

                                <ul className="space-y-3 text-gray-300 mb-8 list-disc pl-5 marker:text-primary">
                                    {exp.description.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-2">
                                    {exp.technologies.map((tech) => (
                                        <Badge key={tech} variant="outline">{tech}</Badge>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
