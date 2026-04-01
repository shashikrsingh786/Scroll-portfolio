import { motion } from 'framer-motion';
import { certifications } from '../../data/resume';
import SectionHeader from '../ui/SectionHeader';
import Card from '../ui/Card';
import { Award, CheckCircle } from 'lucide-react';

export default function Achievements() {
    return (
        <section className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader title="Recognitions" subtitle="Awards & Certifications" />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="p-6 flex items-start gap-4 h-full">
                                <div className="p-3 bg-accent/10 rounded-xl text-accent">
                                    <Award size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white mb-1">{cert.name}</h3>
                                    <p className="text-gray-400 text-sm mb-3">{cert.issuer}</p>
                                    <div className="flex items-center gap-1.5 text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded w-fit">
                                        <CheckCircle size={12} />
                                        <span>Verified • {cert.date}</span>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <Card className="p-6 flex items-start gap-4 h-full border-primary/30 bg-primary/5">
                            <div className="p-3 bg-primary/20 rounded-xl text-primary">
                                <Award size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Winner</h3>
                                <p className="text-gray-400 text-sm mb-3">Intra-College Coding Competition</p>
                                <div className="flex items-center gap-1.5 text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded w-fit">
                                    <CheckCircle size={12} />
                                    <span>1st Place</span>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
